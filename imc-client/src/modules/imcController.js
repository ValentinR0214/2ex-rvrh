const IMCController = {};

IMCController.doIMC  = async datos => {
     return await fetch('http://localhost:8081/api/imc', {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(datos)
    })
        .then(response => response.json())
        .then(({ data }) => { return data })
        .catch(console.log);
}

export default IMCController;