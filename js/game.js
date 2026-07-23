class Game {
  board = Array.from({ length: 20 }, () => Array(10).fill(0));

  mostrarTabuleiro() {
    console.log(this.board);
  }


  // update() {

  // }

  // draw() {

  // }

}

class Piece {
  static T = [
    [0, 1, 0],
    [1, 1, 1],
    [0, 0, 0]
  ];
  static I = [
    [1, 1, 1, 1]
  ];
  static Z = [
    [1, 1, 0],
    [0, 1, 1]
  ];
  static S = [
    [0, 1, 1],
    [1, 1, 0]
  ];
  static O = [
    [1, 1],
    [1, 1]
  ];
  static J = [
    [0, 1],
    [0, 1],
    [1, 1]
  ];
  static L = [
    [1, 0],
    [1, 0],
    [1, 1]
  ];
}
