USE COP4331;

CREATE TABLE IF NOT EXISTS Colors
(
    ID INT NOT NULL AUTO_INCREMENT,
    UserID INT NOT NULL,
    Name VARCHAR(50) NOT NULL,
    PRIMARY KEY (ID)
    );

INSERT INTO Colors (UserID, Name)
VALUES
    (1, 'Blue'),
    (1, 'Red'),
    (1, 'Green'),
    (2, 'Purple');