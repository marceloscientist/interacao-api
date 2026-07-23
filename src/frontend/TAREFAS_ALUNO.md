# Tarefas para o aluno — Finalizar integração Angular ↔ API

Este documento descreve exatamente o que você deve implementar no frontend para que a aplicação converse corretamente com a API. Não inclui comandos de terminal (você já viu isso na aula). Concentre-se no código e nas funções abaixo.

1) Preparar o módulo HTTP

- Abra `src/frontend/src/app/app-module.ts` e adicione o módulo responsável pelo HttpClient (`HttpClientModule`) às importações do módulo Angular. Sem ele, as chamadas HTTP do Angular não funcionarão e você verá o erro "No provider for HttpClient".

2) Serviço de clientes — implementar chamadas HTTP

- Abra `src/frontend/src/app/services/cliente.service.ts`.

- Implemente `getClientes()` usando `this.http.get(...)` e retornando um Observable de `Cliente[]`. Exemplo de implementação esperada:

```ts
getClientes() {
  return this.http.get<Cliente[]>(this.baseUrl).pipe(
    tap(() => this.showMessage('Lista de clientes carregada com sucesso')),
    catchError((err) => this.handleError(err))
  );
}
```

- Implemente `cadastrarCliente()` usando `this.http.post(...)` retornando o novo `Cliente` (ou Observable apropriado). Exemplo:

```ts
cadastrarCliente(cliente: Partial<Cliente>) {
  return this.http.post<Cliente>(this.baseUrl, cliente).pipe(
    tap(() => this.showMessage('Cliente cadastrado com sucesso')),
    catchError((err) => this.handleError(err))
  );
}
```

- Observações importantes:
  - Use `this.http` (injeção do `HttpClient`) para todas as requisições.
  - Sempre aplique `.pipe()` para adicionar operadores RxJS: `tap()` (mensagem de sucesso) e `catchError()` (tratamento de erro).
  - Para tratamento centralizado, reutilize `handleError()` já presente no service para chamar `showMessage()` com `isError = true`.

3) Componente de listagem — carregar dados

- Abra `src/frontend/src/app/components/listar-cliente/listar-cliente.component.ts`.
- No método `loadClientes()` descomente e chame `this.service.getClientes().subscribe(...)` para popular `this.clientes`.

Exemplo:

```ts
loadClientes(): void {
  this.service.getClientes().subscribe((data) => (this.clientes = data));
}
```

4) Componente de cadastro — enviar novo cliente (POST)

- Abra `src/frontend/src/app/components/cadastrar-cliente/cadastrar-cliente.component.ts`.
- No método `cadastrar()` descomente e finalize a chamada a `cadastrarCliente()` e navegue após sucesso.

Exemplo:

```ts
cadastrar(): void {
  const cliente = { nome: this.nome, endereco: this.endereco };
  this.service.cadastrarCliente(cliente).subscribe(() => {
    this.router.navigate(['/clientes']);
  });
}
```

Observação: o POST não foi mostrado em detalhe na aula; implementar o POST é considerado um bônus, mas muito valorizado.

5) SnackBar com cores para sucesso/erro

- O service já utiliza `panelClass` em `showMessage()` com `snack-success` e `snack-error`.
- Adicione estes estilos no CSS global da aplicação (por exemplo em `src/frontend/src/styles.css`) ou no CSS do componente pai:

```css
.snack-success {
  background-color: #4caf50 !important; /* verde */
  color: #fff !important;
}

.snack-error {
  background-color: #f44336 !important; /* vermelho */
  color: #fff !important;
}
```

- O `!important` ajuda a sobrepor os estilos padrões do Material, caso necessário.

6) Principais requisitos de entrega

- As funções `getClientes()` e `cadastrarCliente()` devem estar implementadas e funcionando.
- As requisições devem usar `.pipe()` com `tap()` para mensagens de sucesso e `catchError()` para tratamento de erro; `handleError()` deve exibir mensagens de erro via SnackBar.
- O SnackBar deve exibir verde para sucesso e vermelho para erro (use `panelClass` e os estilos acima).
- O backend deve estar disponível em `http://localhost:3000` para testes locais.

Observação final

- O foco principal é implementar `getClientes()` (obrigatório) e `cadastrarCliente()` (bônus valoroso). Teste a listagem e o cadastro via interface da aplicação.

Boa sorte — entregue o código com as funções implementadas e o tratamento de erros conforme descrito.