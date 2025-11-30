const express = require('express');
const cors = require('cors');
const { sql, config } = require('./db');

const app = express();
const port = 3000;
app.use(cors());



// GET all employees
app.get('/api/employees', async (req, res) => {
  try {
    await sql.connect(config);
    const result = await sql.query('SELECT * FROM Employees');
    res.json(result.recordset);
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// GET employee by ID
app.get('/api/employees/:id', async (req, res) => {
    try {
        let pool = await sql.connect(config);
        let result = await pool.request()
            .input('id', sql.Int, req.params.id)
            .query('SELECT * FROM Employees WHERE Id = @id');
            res.json(result.recordset[0]);
    } catch (err) {
        res.status(500).send(err.message);
    }
});

//POST add employee
app.post('/api/employees', express.json(), async (req, res) => {
    try {
        let pool = await sql.connect(config);
        let result = await pool.request()
            .input('FullName', sql.NVarChar, req.body.FullName)
            .input('Department', sql.NVarChar, req.body.Department)
            .input('Salary', sql.Decimal(18,2), req.body.Salary)
            .query('INSERT INTO Employees (FullName, Department, Salary) VALUES (@FullName, @Department, @Salary)');
            res.status(201).send('Employee added successfully');
    } catch (err) {
        res.status(500).send(err.message);
    }
});

//PUT update employee
app.put('/api/employees/:id', express.json(), async (req, res) => {
    const {FullName, Department, Salary} = req.body;
    
    try {
        let pool = await sql.connect(config);
        let request = await pool.request();
        let updates = [];

        if(FullName !== undefined && FullName!== null){
            updates.push('FullName = @FullName');
            request.input('FullName', sql.NVarChar, FullName);
        }
        if(Department !== undefined && Department!== null){
            updates.push('Department = @Department');
            request.input('Department', sql.NVarChar, Department);
        }
        if(Salary !== undefined && Salary!== null){
            updates.push('Salary = @Salary');
            request.input('Salary', sql.Decimal(18,2), Salary);
        }

        request.input('id', sql.Int, req.params.id);

        const updateQuery = `UPDATE Employees SET ${updates.join(', ')} WHERE Id = @id`;
        
        await request.query(updateQuery);
            
        res.send('Employee updated successfully');
    }
    catch (err) {
        res.status(500).send(err.message);
    }
});

// DELETE employee
app.delete('/api/employees/:id', async (req, res) => {
    try {  
        let pool = await sql.connect(config);
        await pool.request()
            .input('id', sql.Int, req.params.id)
            .query('DELETE FROM Employees WHERE Id = @id');
            res.send('Employee deleted successfully');
    } catch (err) {
        res.status(500).send(err.message);
    }
});



app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
