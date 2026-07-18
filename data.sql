-- Active: 1781800869416@@127.0.0.1@5432@imtihon-6-oy
INSERT INTO users(firstname, lastname, email, password, is_admin, "createdAt", "updatedAt")
VALUES('Xabibulloh', 'Ravshanov', 'xabibullohravshanov01@gmail.com', 
'$2b$10$YLE4QI2nBIDcb/YC9V8iB.IqpMCKyGHkfUj30LxHlQphTri0aMmk2', true, now(), now())

SELECT * FROM users;    