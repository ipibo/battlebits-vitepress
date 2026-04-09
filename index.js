const express = require('express')
const app = express()
const port = 1337

// app.get('/', (req, res) => {
//   res.send('Hello World!')
// })

app.use(express.static('docs/.vitepress/dist'))

app.get('/v4', function(req, res) {
    res.redirect('/');
});



app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

app.use('/images',express.static('images'))
