import { dbpool as db } from "./src/config/db.js";

const insert = async () => {
    const con = await db.getConnection();
    try {
        const [{ insertId: id }] = await db.execute(`INSERT INTO users (first_name, mid_name, last_name, username, email, password, role) 
            VALUES ('a', 'b', 'c', 'abc1dfasdfdsa233', 'manadsasddfgnba', 'sdjbf',3)`);

        // return;
        console.log(id);
        con.release();
    } catch (error) {
        con.release();
        console.log(error.message);
    }
    return;
}

insert();