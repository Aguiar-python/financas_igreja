# Leitor de extrato OFX (Sicredi)

Página `ofx.html`: lê o arquivo `.ofx` do banco e separa, linha a linha, **contribuições** e **despesas**.

- O que o programa reconhece já vem com a categoria preenchida (dízimos e ofertas, cartão Stone, repasse aos pastores, água, luz, internet, impostos, tarifas…).
- O que ele não reconhece fica **em branco, destacado em amarelo**, para você escolher a categoria.
- Ao escolher, ele pergunta se deve **lembrar** a categoria para aquela pessoa ou empresa nos próximos meses.
- O botão **Baixar Excel** gera a planilha com 3 abas: *Lançamentos*, *Resumo* (com fórmulas, que se atualizam se você preencher as categorias no próprio Excel) e *Categorias*.

**Salvar no app:** o botão *Salvar no app* grava na tabela de lançamentos do controle financeiro as linhas que têm categoria (somente tesoureiro e secretaria). Antes de gravar, mostra o resumo e as categorias que serão criadas, o que só o tesoureiro pode fazer. Cada lançamento leva na descrição o código do banco, por exemplo `[OFX 23962822464]`. Por isso, salvar o mesmo extrato de novo não duplica nada: grava só o que ainda faltava. Linhas sem categoria e meses fechados ficam de fora.

**Acesso:** a página pede o mesmo e-mail e senha do controle financeiro (Supabase). Quem já está logado no app entra direto; só entra quem tem perfil cadastrado.

**Supabase sempre ativo:** o robô `.github/workflows/manter-supabase-ativo.yml` consulta o banco a cada 3 dias para o plano gratuito não pausar o projeto. Se ele falhar, o GitHub manda e-mail. Obs.: o GitHub desliga robôs agendados de repositórios sem nenhum commit por 60 dias; se isso acontecer, reative em *Actions*.

**Privacidade:** o extrato é lido só no navegador e não é enviado para nenhum servidor. Não suba arquivos `.ofx` nem `.xlsx` para este repositório: ele é público. O `.gitignore` já bloqueia esses arquivos.

## Como usar online (GitHub Pages)

1. No GitHub, abra **Settings → Pages**.
2. Em *Source*, escolha **Deploy from a branch**, branch `main` e pasta `/ (root)`, e salve.
3. Depois de 1 ou 2 minutos, a página fica em:
   `https://aguiar-python.github.io/financas_igreja/ofx.html`

## Como ensinar novas regras

Edite `regras-ofx.js` direto no GitHub (ícone de lápis). Cada regra diz qual trecho do histórico do banco procurar e qual categoria usar. Exemplo:

```js
{ tipo: 'Despesa', contem: ['ZELA EMPREENDIMENTOS'], categoria: 'Aluguel e imóvel' },
```

As regras que você salva pela tela (botão "lembrar") ficam guardadas só naquele navegador. No fim da página, em *Regras que você salvou*, aparece o texto pronto para copiar e colar no `regras-ofx.js`, para que passem a valer em qualquer computador.
