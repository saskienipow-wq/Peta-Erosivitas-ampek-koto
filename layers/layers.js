var wms_layers = [];


        var lyr_ESRINationalGeographic_0 = new ol.layer.Tile({
            'title': 'ESRI National Geographic',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/NatGeo_World_Map/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Stasiun_Hujan_Agam_1 = new ol.format.GeoJSON();
var features_Stasiun_Hujan_Agam_1 = format_Stasiun_Hujan_Agam_1.readFeatures(json_Stasiun_Hujan_Agam_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Stasiun_Hujan_Agam_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Stasiun_Hujan_Agam_1.addFeatures(features_Stasiun_Hujan_Agam_1);
var lyr_Stasiun_Hujan_Agam_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Stasiun_Hujan_Agam_1, 
                style: style_Stasiun_Hujan_Agam_1,
                popuplayertitle: 'Stasiun_Hujan_Agam',
                interactive: true,
                title: '<img src="styles/legend/Stasiun_Hujan_Agam_1.png" /> Stasiun_Hujan_Agam'
            });
var lyr_ErosivitasAmpekkoto_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Erosivitas Ampek koto<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/ErosivitasAmpekkoto_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [11160878.284629, -43628.368562, 11173344.041091, -30257.157688]
        })
    });

lyr_ESRINationalGeographic_0.setVisible(true);lyr_Stasiun_Hujan_Agam_1.setVisible(true);lyr_ErosivitasAmpekkoto_2.setVisible(true);
var layersList = [lyr_ESRINationalGeographic_0,lyr_Stasiun_Hujan_Agam_1,lyr_ErosivitasAmpekkoto_2];
lyr_Stasiun_Hujan_Agam_1.set('fieldAliases', {'id': 'id', 'Nama Stasi': 'Nama Stasi', 'Faktor R': 'Faktor R', });
lyr_Stasiun_Hujan_Agam_1.set('fieldImages', {'id': 'Hidden', 'Nama Stasi': 'TextEdit', 'Faktor R': 'TextEdit', });
lyr_Stasiun_Hujan_Agam_1.set('fieldLabels', {'Nama Stasi': 'inline label - always visible', 'Faktor R': 'inline label - always visible', });
lyr_Stasiun_Hujan_Agam_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});