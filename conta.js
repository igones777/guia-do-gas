import {firebaseConfig} from './config.js';
const el=id=>document.getElementById(id);
const panel=el('panel'), message=el('message'), google=el('google');
el('account').onclick=()=>panel.showModal();
el('close').onclick=()=>panel.close();
el('privacy').onclick=()=>el('policy').showModal();

async function setup(){
  const {initializeApp}=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js');
  const {initializeAuth,browserSessionPersistence,browserPopupRedirectResolver,
    GoogleAuthProvider,signInWithPopup,onAuthStateChanged,signOut}
    =await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js');
  const auth=initializeAuth(initializeApp(firebaseConfig),{
    persistence:browserSessionPersistence,popupRedirectResolver:browserPopupRedirectResolver
  });
  auth.languageCode='pt-BR';
  onAuthStateChanged(auth,user=>{
    el('accountText').textContent=user?'Minha conta':'Entrar';
    el('intro').textContent=user?
      'Olá, '+(user.displayName||'visitante')+'! Seu tamanho de texto fica salvo neste navegador.':
      'Entre para guardar o tamanho do texto neste navegador. O acesso ao benefício é separado e não exige login aqui.';
    google.hidden=!!user;
    el('logout').hidden=!user;
    message.textContent='';
    window.applyProfile(user?.uid);
  });
  google.onclick=async()=>{
    google.disabled=true;
    try{
      await signInWithPopup(auth,new GoogleAuthProvider());
      panel.close();
    }catch(e){
      message.textContent=e.code==='auth/popup-closed-by-user'?'Entrada cancelada.':'Não foi possível entrar. Verifique se o navegador permite pop-ups e tente novamente.';
    }finally{google.disabled=false}
  };
  el('logout').onclick=async()=>{
    try{await signOut(auth);panel.close()}catch{message.textContent='Não foi possível sair. Tente novamente.'}
  };
}
if(firebaseConfig) setup().catch(()=>message.textContent='Login indisponível no momento. Você pode continuar sem entrar.');
