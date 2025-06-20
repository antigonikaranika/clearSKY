drop database if exists grades_review_db;
create database grades_review_db;
use grades_review_db;

CREATE TABLE reviews (
  grade_id    int NOT NULL, 
  status      boolean DEFAULT false NOT NULL, 
  review_text text, 
  reply_text  text, 
  PRIMARY KEY (grade_id));

INSERT INTO reviews VALUES (1,0,'I reviewed my grade and noticed that I received a low score on Question 3. I believe I provided a correct and complete answer. Could you please let me know what was incorrect in my response? ',NULL),(2,0,'I was going through the graded exam and was surprised to see I only got partial credit for Question 2. I believe my answer correctly implemented the algorithm discussed in class. I would be grateful if you could re-evaluate that part or let me know what I may have misunderstood.',NULL),(3,0,'I was disappointed to see that I only received 4 out of 10 points on Question 3. I reviewed my answer and still can’t figure out what went wrong. I believe I gave a complete and correct answer according to the material covered. Could you please review it again or explain the deductions in more detail?',NULL),(4,0,'Could you please take another look at my answer for Question 4? I think it’s fully correct but I got 3 points. Might there have been a mistake during grading?',NULL);
