/* ===== comunicação com o servidor ===== */

class Servidor {
  constructor(url, grupo) {
    this.url   = url;    // endereço do servidor
    this.grupo = grupo;  // numero do grupo
  }

  // faz um pedido POST com os dados em JSON e devolve a resposta ja convertida
  async pedir(comando, dados) {
    const response = await fetch(this.url + comando, {
      method: 'POST',
      body: JSON.stringify(dados)
    });
    const mensagem = await response.json();
    if ('error' in mensagem)
      throw new Error(mensagem.error);
    return mensagem;
  }

  register(nick, password) {
    return this.pedir('register', { nick, password });
  }

  ranking() {
    return this.pedir('ranking', { group: this.grupo });
  }

  join(nick, password) {
    return this.pedir('join', { group: this.grupo, nick, password });
  }

  leave(nick, password, game) {
    return this.pedir('leave', { nick, password, game });
  }

  notify(nick, password, game, position) {
    return this.pedir('notify', { nick, password, game, position });
  }

  draw(nick, password, game) {
    return this.pedir('draw', { nick, password, game });
  }
  // abre o canal de atualizações; cada mensagem recebida é passada a aoReceber
  update(nick, game, aoReceber) {
    const url = this.url + 'update?nick=' + encodeURIComponent(nick)
                         + '&game=' + encodeURIComponent(game);
    const fonte = new EventSource(url);
    fonte.onmessage = event => aoReceber(JSON.parse(event.data));
    return fonte;
  }
}
const servidor = new Servidor('http://twserver.alunos.dcc.fc.up.pt/', 38);