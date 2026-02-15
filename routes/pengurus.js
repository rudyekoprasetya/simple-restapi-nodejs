const express = require('express')
const router = express.Router()
//import express validator
const { body, validationResult } = require('express-validator');
//import database connection
const connection = require('../config/database');
const { status } = require('express/lib/response');
const req = require('express/lib/request');

// tampil data 
router.get('/', function(req, res) {
    //query 
    connection.query('SELECT * FROM pengurus ORDER BY id DESC', function (err, rows) {
        if(err) {
            return res.status(500).json({
                status: false,
                message: 'Internal Server Error'
            })
        } else {
            return res.status(200).json({
                status: true,
                message: 'List Data',
                data: rows
            })
        }
    })
})

//simpan data
router.post('/store', [
    //validation
    body('id').notEmpty(),
    body('nama').notEmpty(),
], (req, res) => {
    const errors = validationResult(req)

    if(!errors.isEmpty()) {
        return res.status(422).json({
            errors: errors.array()
        })
    }

    // define form data 
    let formData = {
        id: req.body.id,
        nama: req.body.nama,
        alamat: req.body.alamat,
        gender: req.body.gender,
        gaji: req.body.gaji
    }

    //insert query
    connection.query('INSERT INTO pengurus SET ?', formData, function(err, rows) {
        if(err) {
            return res.status(500).json({
                status: false,
                message: 'Internal Server Error'
            })
        } else {
            return res.status(201).json({
                status: true,
                message: 'Insert data Successfully',
                data: rows[0]
            })
        }
    })
})

// cari data 
router.get('/(:id)', function (req, res) {
    let id = req.params.id
    //query cari data
    connection.query(`SELECT * FROM pengurus WHERE id = ${id}`, function(err, rows) {
        if(err) {
             return res.status(500).json({
                status: false,
                message: 'Internal Server Error'
            })
        }
        //not found
        if(rows.length <= 0 ) {
             return res.status(404).json({
                status: false,
                message: 'Data Not Found!'
            })
        } else {
             return res.status(200).json({
                status: true,
                message: 'Detail Data',
                data: rows[0]
            })
        }
    })
})

// update data 
router.patch('/update/:id', [
    //validation
    body('nama').notEmpty(),
], (req, res) => {
    const errors = validationResult(req)
    if(!errors.isEmpty()) {
        return res.status(422).json({
            errors: errors.array()
        })
    }

    let id = req.params.id
    // define form data 
    let formData = {
        nama: req.body.nama,
        alamat: req.body.alamat,
        gender: req.body.gender,
        gaji: req.body.gaji
    }

    //update query
    connection.query(`UPDATE pengurus SET ? WHERE id = ${id}`, formData, function(err, rows){
        if(err) {
            return res.status(500).json({
                status: false,
                message: 'Internal Server Error'
            })
        } else {
            return res.status(200).json({
                status: true,
                message: 'Update data Successfully'
            })
        }
    })
})

// hapus data 
router.delete('/delete/(:id)', function(req, res) {
    let id = req.params.id
    
    //query hapus
    connection.query(`DELETE FROM pengurus WHERE id = ${id}`, function(err, rows){
        if(err) {
            return res.status(500).json({
                status: false,
                message: 'Internal Server Error'
            })
        } else {
            return res.status(200).json({
                status: true,
                message: 'Delete data Successfully'
            })
        }
    })
})

module.exports = router