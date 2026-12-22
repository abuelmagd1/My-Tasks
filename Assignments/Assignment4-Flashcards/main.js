class App {
  constructor() {
    this.$ = s => document.querySelector(s);
    this.card = this.$('#card');
    FLASHCARD_DECKS.forEach(deck => {
      const b = document.createElement('button');
      b.textContent = deck.title;
      b.onclick = () => this.start(deck);
      this.$('#menu').appendChild(b);
    });
    this.$('.to-menu').onclick = () => this.show('menu');
    this.$('.continue').onclick = () => this.wrong.length ? this.round(this.wrong) : this.start(this.deck);
    this.card.onpointerdown = e => {
      this.startX = e.clientX;
      this.card.setPointerCapture(e.pointerId);
      this.card.style.transition = 'none';
    };
    this.card.onpointermove = e => {
      if (this.startX !== null) this.card.style.transform = `translateX(${e.clientX - this.startX}px)`;
    };
    this.card.onpointerup = e => this.release(e.clientX - this.startX);
    this.card.onpointercancel = () => this.release(100);
  }
  show(id) { ['menu', 'game', 'results'].forEach(s => this.$('#' + s).hidden = s !== id); }
  start(deck) {
    this.deck = deck;
    this.right = 0;
    this.round(Object.keys(deck.words));
  }
  round(words) {
    this.queue = [...words];
    this.wrong = [];
    this.show('game');
    this.next();
  }
  next() {
    this.$('#right').textContent = this.right;
    this.$('#wrong').textContent = this.wrong.length;
    if (!this.queue.length) return this.finish();
    this.word = this.queue.shift();
    this.startX = null;
    this.card.className = '';
    this.card.textContent = this.word;
    this.card.style.cssText = 'animation: none';
    void this.card.offsetWidth; // restart animation
    this.card.style.cssText = '';
  }
  release(dx) {
    if (this.startX === null) return;
    this.startX = null;
    if (Math.abs(dx) > 150) {
      dx > 0 ? this.right++ : this.wrong.push(this.word);
      return this.next();
    }
    this.card.style.transition = 'transform .6s';
    this.card.style.transform = 'none';
    if (Math.abs(dx) < 5) {
      const back = this.card.classList.toggle('back');
      this.card.textContent = back ? this.deck.words[this.word] : this.word;
    }
  }
  finish() {
    const total = Object.keys(this.deck.words).length;
    this.$('.percent').textContent = Math.round(this.right / total * 100);
    this.$('.correct').textContent = this.right;
    this.$('.incorrect').textContent = this.wrong.length;
    this.$('.continue').textContent = this.wrong.length ? 'Continue' : 'Start over?';
    this.show('results');
  }
}
const app = new App();
