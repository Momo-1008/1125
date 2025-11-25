Highcharts.chart('container', {
    chart: {
        type: 'pie',
        zooming: {
            type: 'xy'
        },
        panning: {
            enabled: true,
            type: 'xy'
        },
        panKey: 'shift'
    },
    title: {
        text: '2024全球五大洲來台旅客圓餅圖'
    },
    tooltip: {
        valueSuffix: ''
    },
    subtitle: {
        text:
        '資料來源：觀光署'
    },
    plotOptions: {
        pie: {
            allowPointSelect: true,
            cursor: 'pointer',
            dataLabels: [{
                enabled: true,
                distance: 20
            }, {
                enabled: true,
                distance: -40,
                format: '{point.percentage:.1f}%',
                style: {
                    fontSize: '1.2em',
                    textOutline: 'none',
                    opacity: 0.7
                },
                filter: {
                    operator: '>',
                    property: 'percentage',
                    value: 10
                }
            }]
        }
    },
    series: [
        {
            name: '人次',
            colorByPoint: true,
            data: [
                {
                    name: '亞洲地區',
                    y: 4765615
                },
                {
                    name: '非洲地區',
                    sliced: true,
                    selected: true,
                    y: 11725
                },
                {
                    name: '美洲地區',
                    y: 827459
                },
                {
                    name: '大洋洲地區',
                    y: 142357
                },
                {
                    name: '歐洲地區',
                    y: 412348
                },
                {
                    name: '其他未列明',
                    y: 813
                }
            ]
        }
    ]
});