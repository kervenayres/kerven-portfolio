# Kerven Ayres — Portfólio de Edição de Vídeo

Site portfólio bilíngue (Português / Inglês) construído com Next.js + Tailwind CSS.
Pronto para deploy gratuito na Vercel.

---

## 🚀 Como colocar no ar (passo a passo)

### 1. Suba para o GitHub
```bash
git init
git add .
git commit -m "Primeira versão do portfólio"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/kerven-portfolio.git
git push -u origin main
```

### 2. Conecte na Vercel
1. Entre em https://vercel.com e faça login com sua conta do GitHub
2. Clique em **Add New → Project**
3. Selecione o repositório `kerven-portfolio`
4. A Vercel detecta o Next.js sozinho — só clicar em **Deploy**
5. Em ~1 minuto seu site está no ar com um link tipo `kerven-portfolio.vercel.app`

### 3. Atualizações futuras
Qualquer mudança é só:
```bash
git add .
git commit -m "descrição da mudança"
git push
```
A Vercel republica automaticamente. Não precisa fazer mais nada.

---

## ✏️ Como editar o conteúdo

Quase tudo que você vai querer mudar está em **um único arquivo**:

### `app/content.js`
- **`shorts`** — lista dos vídeos verticais (Shorts). Para adicionar/remover, edite os IDs.
  O ID é o final da URL do YouTube: `youtube.com/shorts/dRwkvC8dJ0M` → o ID é `dRwkvC8dJ0M`
- **`longform`** — os videoclipes (formato 16:9). Mesma lógica.
  Para `youtube.com/watch?v=jZzhlsB05Io` → o ID é `jZzhlsB05Io`
- **`t`** — todos os textos, em `pt` e `en`. Se editar um, edite o outro também.
- **`tools`** — os cards de ferramentas e habilidades.
- **`services`** — as tags de serviços na seção de contato.
- **`contact`** — e-mail, WhatsApp e Instagram.

### Trocar as cores
Abra `tailwind.config.js` e mude os valores em `colors`:
- `amber` / `gold` — o destaque quente (laranja/dourado)
- `volt` — o azul frio dos ícones
- `ink` / `graphite` / `panel` — os tons de fundo

---

## 🧪 Rodar localmente (opcional)

Se quiser ver no seu computador antes de subir:
```bash
npm install
npm run dev
```
Abre em http://localhost:3000

---

## 📁 Estrutura

```
app/
  content.js    ← TODO o conteúdo (edite aqui)
  page.js       ← a página e os componentes
  layout.js     ← metadados e fontes
  globals.css   ← estilos e a timeline animada
tailwind.config.js  ← cores e tema
```

## Observações

- Os vídeos são incorporados direto do YouTube (embed) — não pesam no site.
- O botão de WhatsApp já abre com uma mensagem pronta (muda conforme o idioma).
- O site é responsivo (funciona bem no celular) e tem uma linha do tempo de
  edição animada no rodapé que acompanha a rolagem — é o elemento visual assinatura.
