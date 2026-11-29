import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { Chess } from "chess.js";

describe("Portfolio Chess Arena Rules", () => {
  it("initializes standard starting position with 20 legal opening moves", () => {
    const game = new Chess();
    assert.equal(game.turn(), "w");
    assert.equal(game.isGameOver(), false);
    assert.equal(game.moves().length, 20);
  });

  it("detects Fool's Mate checkmate correctly", () => {
    const game = new Chess();
    game.move("f3");
    game.move("e5");
    game.move("g4");
    game.move("Qh4#");
    assert.equal(game.isCheckmate(), true);
    assert.equal(game.isGameOver(), true);
    assert.equal(game.turn(), "w");
  });
});
