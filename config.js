var config = {
     style: 'mapbox://styles/mark150/cmmmbq681008i01s9h9e3dt70',
    // leave commented to use Mapbox Standard Style
    accessToken: 'pk.eyJ1IjoibWFyazE1MCIsImEiOiJjbW1tYXRpZmwyMjh0MnBzb2s5ZW5oYXdoIn0.4C0wwNxivaK4ocZ7kOf0vQ',
    showMarkers: false,
    markerColor: '#3FB1CE',
    //projection: 'equirectangular',
    //Read more about available projections here
    //https://docs.mapbox.com/mapbox-gl-js/example/projections/
    inset: true,
    insetOptions: {
        markerColor: 'orange'
    },
    insetPosition: 'bottom-right',
    theme: 'dark',
    use3dTerrain: false, //set true for enabling 3D maps.
    auto: false,
    title: 'Patrimonio de Cádiz',
    subtitle: 'Storymap de puntos de interés sobre el patrimonio histórico de Cádiz',
    byline: 'Marcos Guerra',
    footer: 'Source: source citations, etc. <br> Created using <a href="https://github.com/mapbox/storytelling" target="_blank">Mapbox Storytelling</a> template.',
    chapters: [
        {
            id: 'slug-style-id',
            alignment: 'left',
            hidden: false,
            title: 'Yacimiento Arqueológico de Doña Blanca (El Puerto de Santa María)',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Lagar_siglo_IV_Do%C3%B1a_Blanca.jpg/500px-Lagar_siglo_IV_Do%C3%B1a_Blanca.jpg',
            description: 'El yacimiento o área arqueológica Castillo de Doña Blanca está situado en el pago de Sidueña, en el término municipal de El Puerto de Santa María, en la provincia de Cádiz, al suroeste de Andalucía. Con un área de 200 hectáreas está protegido bajo la figura Bien de Interés Cultural.',
            location: {
                center: [-6.161014940913611, 36.627871082760315],
                zoom: 19,
                pitch: 70,
                bearing: 129.60
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [
                // {
                //     layer: 'layer-name',
                //     opacity: 1,
                //     duration: 5000
                // }
            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]
        },
        {
            id: 'second-identifier',
            alignment: 'right',
            hidden: false,
            title: 'Teatro Romano de Cádiz',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Teatro_Romano_de_C%C3%A1diz_-_Grader%C3%ADo.JPG/500px-Teatro_Romano_de_C%C3%A1diz_-_Grader%C3%ADo.JPG',
            description: 'El teatro romano de Cádiz o Teatro de Balbo se descubrió en el año 1980 en unas excavaciones arqueológicas destinadas a localizar el Castillo de la Villa.',
            location: {
                center: [-6.2936113832476135, 36.528284009364484],
                zoom: 15.87,
                pitch: 15.20,
                bearing: -43.2,
                // flyTo additional controls-
                // These options control the flight curve, making it move
                // slowly and zoom out almost completely before starting
                // to pan.
                //speed: 2, // make the flying slow
                //curve: 1, // change the speed at which it zooms out
            },
            mapAnimation: 'flyTo',
            rotateAnimation: true,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'third-identifier',
            alignment: 'left',
            hidden: false,
            title: 'Faro de Trafalgar',
            image: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/CaboDeTrafalgarFaro.jpg',
            description: 'El faro de Cabo Trafalgar es un faro levantado en 1860 muy próximo a la torre almenara del mismo nombre. Está situado en el término municipal de Barbate',
            location: {
                center: [-6.026934180203916, 36.18966667511876],
                zoom: 12.52,
                pitch: 8.01,
                bearing: 0.00
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'fourth-chapter',
            alignment: 'fully',
            hidden: false,
            title: 'Castillo de Guzmán el Bueno (Tarifa)',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Tarifa_castillo.jpg/500px-Tarifa_castillo.jpg',
            description: 'El Castillo de Guzmán el Bueno es una impresionante fortaleza califal del siglo X (año 960) situada en Tarifa, diseñada por Abderramán III para proteger el Estrecho de Gibraltar.',
            location: {
                center: [-5.602900458100894, 36.0116583294458],
                zoom: 14.55,
                pitch: 30.30,
                bearing: -15.82
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        }
    ]
};
