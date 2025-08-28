-- Christian Library Sample Data
USE library_management;

-- Update categories and add Christian resources
UPDATE books SET 
    title = 'King James Version Bible',
    author = 'Various Authors',
    isbn = '9780521507400',
    category = 'Bible - KJV'
WHERE book_id = 1;

UPDATE books SET 
    title = 'New International Version Bible',
    author = 'Various Authors', 
    isbn = '9780310449040',
    category = 'Bible - NIV'
WHERE book_id = 2;

UPDATE books SET 
    title = 'Hudson Taylor: A Biography',
    author = 'Dr. Howard Taylor',
    isbn = '9780802456229',
    category = 'Missionary Biography'
WHERE book_id = 3;

UPDATE books SET 
    title = 'Amazing Grace: The Story of John Newton',
    author = 'John Pollock',
    isbn = '9780060669751', 
    category = 'Christian Biography'
WHERE book_id = 4;

-- Add more Christian resources
INSERT INTO books (title, author, isbn, category) VALUES
('English Standard Version Bible', 'Various Authors', '9781433544019', 'Bible - ESV'),
('New American Standard Bible', 'Various Authors', '9780310449317', 'Bible - NASB'),
('The Message Bible', 'Eugene Peterson', '9781576839300', 'Bible - MSG'),
('Through Gates of Splendor', 'Elisabeth Elliot', '9780842371957', 'Missionary Biography'),
('Joni: An Unforgettable Story', 'Joni Eareckson Tada', '9780310246510', 'Christian Biography'),
('Mere Christianity', 'C.S. Lewis', '9780060652920', 'Christian Apologetics'),
('The Purpose Driven Life', 'Rick Warren', '9780310205715', 'Christian Living'),
('Jesus Calling', 'Sarah Young', '9781591451884', 'Devotional'),
('My Utmost for His Highest', 'Oswald Chambers', '9780929239576', 'Devotional'),
('Hymns of Faith', 'Various', '9780834170506', 'Hymnal'),
('Worship & Praise Songbook', 'Various', '9780834171343', 'Choruses'),
('Great Hymns of the Faith', 'Various', '9780834170513', 'Hymnal'),
('Contemporary Christian Songs', 'Various', '9780834171350', 'Modern Worship'),
('Missionary Stories for Children', 'Various Authors', '9780875085234', 'Children - Missionary'),
('Bible Stories for Kids', 'Various Authors', '9780310750130', 'Children - Bible');

-- Update member types for Christian context
UPDATE members SET 
    name = 'Pastor John Smith',
    email = 'pastor.john@church.org',
    membership_type = 'Staff'
WHERE member_id = 1;

UPDATE members SET 
    name = 'Sister Mary Johnson', 
    email = 'mary.johnson@mission.org',
    membership_type = 'Faculty'
WHERE member_id = 2;

-- Add more Christian members
INSERT INTO members (name, email, phone, membership_type) VALUES
('Missionary David Brown', 'david@missions.org', '555-0123', 'Faculty'),
('Youth Pastor Sarah Wilson', 'sarah@youthministry.org', '555-0124', 'Staff'),
('Bible Study Leader Mike Davis', 'mike@biblestudy.org', '555-0125', 'Student'),
('Choir Director Lisa Anderson', 'lisa@churchmusic.org', '555-0126', 'Staff');