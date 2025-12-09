// utils/layouts.js

export const COLLAGE_SIZE = 800; 

export const LAYOUT_OPTIONS = {
    L_4_SQUARE: {
        name: "4 Foto - Kotak (2x2)",
        maxPhotos: 4,
        template: '/frames/template_4_square.png', 
        map: [
            { x: 0, y: 0, w: 400, h: 400 },
            { x: 400, y: 0, w: 400, h: 400 },
            { x: 0, y: 400, w: 400, h: 400 },
            { x: 400, y: 400, w: 400, h: 400 }
        ]
    },
    L_3_STRIP: {
        name: "3 Foto - Strip Vertikal",
        maxPhotos: 3,
        template: '/frames/template_3_strip.png', 
        map: [
            { x: 0, y: 0, w: 800, h: 266 },    
            { x: 0, y: 267, w: 800, h: 266 },  
            { x: 0, y: 534, w: 800, h: 266 }   
        ]
    }
};