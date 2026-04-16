function preload() {
  this.load.image('sky', 'assets/images/sky.png');
  this.load.image('ground', 'assets/images/ground.png');
  this.load.image('star', 'assets/images/star.png');
  this.load.spritesheet('dude',
    'assets/sprites/dude.png',
    { frameWidth: 32, frameHeight: 48 }
  );
}