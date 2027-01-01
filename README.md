# Guia do Gás

## Visão geral do projeto — Igones

Guia informativo independente com links oficiais para consultas sobre o programa de gás, sem cobrança ou coleta própria de CPF.


Guia independente, sem vínculo com o Governo Federal. Os links de consulta, revendas e acompanhamento abrem o portal oficial do programa. Não há coleta de CPF ou cobrança.

## GitHub Pages

Em Settings → Pages, selecione GitHub Actions. O fluxo pages.yml publica a página a cada envio à branch main. Para testar localmente, use `python3 -m http.server 8080` e abra http://localhost:8080.

## Entrada opcional pelo Google

1. No [Firebase](https://console.firebase.google.com/), crie um projeto e registre um app Web chamado Guia do Gás. Não é necessário ativar Hosting, Analytics ou banco de dados.
2. Em Authentication → Sign-in method, ative Google e escolha o e-mail de suporte.
3. Em Authentication → Settings → Authorized domains, adicione o domínio onde o site será publicado. Para testes locais adicione localhost.
4. Em Configurações do projeto → Geral → Seus aplicativos, copie o objeto público do SDK Web. Substitua null em config.js pelo objeto, mantendo export const firebaseConfig. Nunca inclua uma conta de serviço ou segredo OAuth.
5. Publique a alteração. Teste entrar, alterar o tamanho da letra, sair e entrar novamente. Confira a política de privacidade antes de liberar para visitantes.

A sessão usa Firebase Authentication e dura apenas na aba atual. As preferências são locais por conta. Sem configuração, o site continua funcionando e não carrega o SDK. Não há integração de identidade com o governo.

Fontes Nunito Sans e ícones Lucide com licenças incluídas.
