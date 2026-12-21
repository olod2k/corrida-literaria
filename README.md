# Lili vs Lulu 2027

Corrida de leitura entre duas pessoas, de 1º de janeiro a 31 de dezembro de 2027, em estilo fliperama de 8 bits. App estático (HTML/CSS/JS), instalável como PWA.

## Instalar no celular
- **iPhone:** abra o link no Safari, toque em Compartilhar e em "Adicionar à Tela de Início".
- **Android:** Chrome, menu, "Instalar app".

## Contas e multiplayer (Firebase, gratuito)
Cada pessoa entra com a própria conta. O app descobre quem é quem e sincroniza os livros entre os celulares.

1. No [console do Firebase](https://console.firebase.google.com), abra o projeto.
2. **Authentication** > Começar > **E-mail/senha** > Ativar.
3. Aba **Usuários** > Adicionar usuário: crie as duas contas (e-mail e senha de cada pessoa).
4. **Realtime Database** > aba **Regras**: cole as regras abaixo, trocando pelos dois e-mails em minúsculas, e clique em Publicar.
5. Engrenagem > **Configurações do projeto** > Geral: copie a **Chave de API da Web**. Se não aparecer, registre um app da Web (ícone `</>`) e copie o `apiKey`.
6. No app: **Ajustes > Conta e multiplayer**. Preencha URL do banco, chave de API, código da sala, e-mail e senha, e toque em Entrar. Depois marque "Quem sou eu?".

```json
{"rules":{"rooms":{"$room":{
  ".read":"auth != null && (auth.token.email == 'lili@exemplo.com' || auth.token.email == 'lulu@exemplo.com')",
  ".write":"auth != null && (auth.token.email == 'lili@exemplo.com' || auth.token.email == 'lulu@exemplo.com')"
}}}}
```

Sem a chave de API, o app usa o modo simples (só URL e código da sala, com regras abertas).
