
class FaceGame extends Phaser.Scene {

    constructor() {

        super("FaceGame");

    }

    create() {

        this.score = 0;

        this.timeLeft = 30;

        this.gameOver = false;

        this.add.text(20, 20, "Click the PINK smiling faces!", {

            fontSize: "24px",

            color: "#ffffff"

        });

        this.scoreText = this.add.text(20, 55, "Score: 0", {

            fontSize: "22px",

            color: "#ffffff"

        });

        this.timerText = this.add.text(650, 20, "Time: 30", {

            fontSize: "22px",

            color: "#ffffff"

        });

        this.messageText = this.add.text(400, 560, "", {

            fontSize: "22px",

            color: "#ffff00"

        }).setOrigin(0.5);

        this.faces = [];

        this.spawnFaces();

        this.time.addEvent({

            delay: 1000,

            callback: () => {

                if (this.gameOver) return;

                this.timeLeft--;

                this.timerText.setText("Time: " + this.timeLeft);

                if (this.timeLeft <= 0) {

                    this.endGame();

                }

            },

            loop: true

        });

    }

    spawnFaces() {

        for (let i = 0; i < 12; i++) {

            this.createFace(

                Phaser.Math.Between(80, 720),

                Phaser.Math.Between(120, 500)

            );

        }

    }

    createFace(x, y) {

        const colors = [

            { name: "pink", value: 0xff69b4 },

            { name: "blue", value: 0x4da6ff },

            { name: "green", value: 0x66cc66 },

            { name: "purple", value: 0xaa66ff },

            { name: "yellow", value: 0xffdd44 }

        ];

        const expressions = ["smile", "frown", "grimace"];

        const color = Phaser.Utils.Array.GetRandom(colors);

        const expression = Phaser.Utils.Array.GetRandom(expressions);

        const group = this.add.container(x, y);

        const body = this.add.circle(0, 0, 35, color.value);

        body.setStrokeStyle(3, 0xffffff);

        const leftEye = this.add.circle(-12, -10, 4, 0x000000);

        const rightEye = this.add.circle(12, -10, 4, 0x000000);

        let mouth;

        if (expression === "smile") {

            mouth = this.add.arc(0, 5, 15, 0, 180, false, 0x000000);

            mouth.setRotation(0);

        } else if (expression === "frown") {

            mouth = this.add.arc(0, 18, 15, 180, 360, false, 0x000000);

        } else {

            mouth = this.add.rectangle(0, 15, 25, 5, 0x000000);

        }

        group.add([body, leftEye, rightEye, mouth]);

        group.setSize(70, 70);

        group.setInteractive(

            new Phaser.Geom.Circle(0, 0, 35),

            Phaser.Geom.Circle.Contains

        );

        group.colorName = color.name;

        group.expression = expression;

        group.on("pointerdown", () => {

            if (this.gameOver) return;

            if (group.colorName === "pink" && group.expression === "smile") {

                this.score += 10;

                this.messageText.setText("+10 correct!");

            } else {

                this.score -= 5;

                this.messageText.setText("-5 wrong face!");

            }

            this.scoreText.setText("Score: " + this.score);

            group.destroy();

            this.createFace(

                Phaser.Math.Between(80, 720),

                Phaser.Math.Between(120, 500)

            );

        });

        this.tweens.add({

            targets: group,

            y: y + Phaser.Math.Between(-30, 30),

            duration: Phaser.Math.Between(800, 1400),

            yoyo: true,

            repeat: -1

        });

        this.faces.push(group);

    }

    endGame() {

        this.gameOver = true;

        this.add.rectangle(400, 300, 800, 600, 0x000000, 0.75);

        let result = this.score >= 100 ? "YOU WIN!" : "GAME OVER";

        this.add.text(400, 250, result, {

            fontSize: "48px",

            color: "#ffffff"

        }).setOrigin(0.5);

        this.add.text(400, 310, "Final Score: " + this.score, {

            fontSize: "28px",

            color: "#ffff00"

        }).setOrigin(0.5);

        this.add.text(400, 370, "Click to restart", {

            fontSize: "24px",

            color: "#ffffff"

        }).setOrigin(0.5);

        this.input.once("pointerdown", () => {

            this.scene.restart();

        });

    }

}

const config = {

    type: Phaser.AUTO,

    width: 800,

    height: 600,

    backgroundColor: "#222244",

    scene: FaceGame

};
new Phaser.Game(config);

