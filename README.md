## Aplikasi Rest Server Express dan MYSQL
1. Buatlah database di mysql dengan nama **pengurus**
2. import file pengurus.sql ke dalam database pengurus
3. sesuaikan koneksi kedatabase pada file **config/database.js**

```javascript
let connection = mysql.createConnection({
    host : 'localhost',
    user : 'root',
    password: '',
    database: 'pengurus'
})
```
4. jalankan perintah

```javascript
npm install
```

5. untuk menjalakan lakukan perintah

```javascript
npm run start
```