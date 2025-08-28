const db = require('../config/database');

class Member {
  static async create(memberData) {
    const { name, email, phone, membership_type } = memberData;
    const [result] = await db.execute(
      'INSERT INTO members (name, email, phone, membership_type) VALUES (?, ?, ?, ?)',
      [name, email, phone, membership_type]
    );
    return result.insertId;
  }

  static async findAll() {
    const [rows] = await db.execute('SELECT * FROM members ORDER BY name');
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.execute('SELECT * FROM members WHERE member_id = ?', [id]);
    return rows[0];
  }

  static async update(id, memberData) {
    const { name, email, phone, membership_type } = memberData;
    await db.execute(
      'UPDATE members SET name = ?, email = ?, phone = ?, membership_type = ? WHERE member_id = ?',
      [name, email, phone, membership_type, id]
    );
  }

  static async delete(id) {
    await db.execute('DELETE FROM members WHERE member_id = ?', [id]);
  }
}

module.exports = Member;