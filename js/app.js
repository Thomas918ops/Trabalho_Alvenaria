function calcular(){
    const area = document.getElementById('area').value;
    const blocosPorM2 = 12.5;
    const total = (area * blocosPorM2).toFixed(1);
    document.getElementById('resultado').innerText = `Você precisará de aproximadamente ${total} blocos.`;
}