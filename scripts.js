document.getElementById('search-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const departure = document.getElementById('departure').value;
    const destination = document.getElementById('destination').value;
    const date = document.getElementById('date').value;

    // 임시 항공사 데이터 (추후 API를 활용할 수도 있음)
    const airlines = [
        { name: "대한항공", price: "100,000원", service: "기내식, 무료 와이파이", other: "가장 넓은 좌석" },
        { name: "아시아나항공", price: "95,000원", service: "기내식, 개인 모니터", other: "훌륭한 고객 서비스" },
        { name: "저가항공", price: "50,000원", service: "기내식 없음", other: "저렴한 가격" }
    ];

    // 테이블에 데이터 채우기
    const tableBody = document.getElementById('compare-table').querySelector('tbody');
    tableBody.innerHTML = ''; // 이전 데이터 제거

    airlines.forEach(airline => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${airline.name}</td>
            <td>${airline.price}</td>
            <td>${airline.service}</td>
            <td>${airline.other}</td>
        `;
        tableBody.appendChild(row);
    });
});
