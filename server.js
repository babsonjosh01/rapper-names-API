const express = require('express')
const app = express()
const PORT = 8000

const rappers = {
    'drake':{
        'age':38,
        'birthName': 'Aubrey Drake Graham',
        'birthLocation': 'Toronto,Canada'
    },
    'lil wayne':{
        'age':43,
        'birthName':'Dwayne Michael Carter Jr',
        'birthLocation': ' New Orleans, Louisiana, United States'
    },
    'cardi b':{
        'age':33,
        'birthName':'Belcalis Marlenis Almánza',
        'birthLocation': ' Washington Heights, New York, United States'
    },
    'unknown':{
        'age':0,
        'birthName':'unknown',
        'birthLocation': 'unknown'
    },
    
 
}

app.get('/', (request, response)=> {
    response.sendFile(__dirname + '/index.html')
})

app.get('/api/:name', (request,response)=>{
    const rapperName = request.params.name.toLowerCase()
    if (rappers[rapperName]){
        response.json(rappers[rapperName])
    }else{
        response.json(rappers['unknown'])
    }

})

app.listen(PORT, ()=>{
    console.log(`The server is now running on port ${PORT}: Better Go Catch It!`)
})