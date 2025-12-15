var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Batas_Administrasi_AR_1 = new ol.format.GeoJSON();
var features_Batas_Administrasi_AR_1 = format_Batas_Administrasi_AR_1.readFeatures(json_Batas_Administrasi_AR_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Batas_Administrasi_AR_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Batas_Administrasi_AR_1.addFeatures(features_Batas_Administrasi_AR_1);
var lyr_Batas_Administrasi_AR_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Batas_Administrasi_AR_1, 
                style: style_Batas_Administrasi_AR_1,
                popuplayertitle: 'Batas_Administrasi_AR',
                interactive: true,
                title: '<img src="styles/legend/Batas_Administrasi_AR_1.png" /> Batas_Administrasi_AR'
            });
var format_HGB_JOIN_2 = new ol.format.GeoJSON();
var features_HGB_JOIN_2 = format_HGB_JOIN_2.readFeatures(json_HGB_JOIN_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_HGB_JOIN_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_HGB_JOIN_2.addFeatures(features_HGB_JOIN_2);
var lyr_HGB_JOIN_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_HGB_JOIN_2, 
                style: style_HGB_JOIN_2,
                popuplayertitle: 'HGB_JOIN',
                interactive: true,
    title: 'HGB_JOIN<br />\
    <img src="styles/legend/HGB_JOIN_2_0.png" /> < 1 Tahun<br />\
    <img src="styles/legend/HGB_JOIN_2_1.png" /> 10-20 Tahun<br />\
    <img src="styles/legend/HGB_JOIN_2_2.png" /> 20-30 Tahun<br />\
    <img src="styles/legend/HGB_JOIN_2_3.png" /> 5-10 Tahun<br />' });

lyr_OSMStandard_0.setVisible(true);lyr_Batas_Administrasi_AR_1.setVisible(true);lyr_HGB_JOIN_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Batas_Administrasi_AR_1,lyr_HGB_JOIN_2];
lyr_Batas_Administrasi_AR_1.set('fieldAliases', {'Id': 'Id', 'KABUPATEN': 'KABUPATEN', 'KECAMATAN': 'KECAMATAN', 'DESA': 'DESA', 'SUMBER': 'SUMBER', });
lyr_HGB_JOIN_2.set('fieldAliases', {'KECAMATAN': 'KECAMATAN', 'KELURAHAN': 'KELURAHAN', 'TIPEHAK': 'TIPEHAK', 'NIB': 'NIB', 'LUASPETA': 'LUASPETA', 'TIPEHAK_1': 'TIPEHAK_1', 'TAHUN_1': 'TAHUN_1', 'Nama_Pemil': 'Nama_Pemil', 'Tgl_Terbit': 'Tgl_Terbit', 'Masa_Berla': 'Masa_Berla', 'Sisa_Waktu': 'Sisa_Waktu', 'Nomor_Hak': 'Nomor_Hak', 'Keterangan': 'Keterangan', });
lyr_Batas_Administrasi_AR_1.set('fieldImages', {'Id': 'Range', 'KABUPATEN': 'TextEdit', 'KECAMATAN': 'TextEdit', 'DESA': 'TextEdit', 'SUMBER': 'TextEdit', });
lyr_HGB_JOIN_2.set('fieldImages', {'KECAMATAN': 'TextEdit', 'KELURAHAN': 'TextEdit', 'TIPEHAK': 'TextEdit', 'NIB': 'TextEdit', 'LUASPETA': 'TextEdit', 'TIPEHAK_1': 'TextEdit', 'TAHUN_1': 'TextEdit', 'Nama_Pemil': 'TextEdit', 'Tgl_Terbit': 'DateTime', 'Masa_Berla': 'DateTime', 'Sisa_Waktu': 'TextEdit', 'Nomor_Hak': 'TextEdit', 'Keterangan': 'TextEdit', });
lyr_Batas_Administrasi_AR_1.set('fieldLabels', {'Id': 'no label', 'KABUPATEN': 'no label', 'KECAMATAN': 'no label', 'DESA': 'inline label - visible with data', 'SUMBER': 'no label', });
lyr_HGB_JOIN_2.set('fieldLabels', {'KECAMATAN': 'no label', 'KELURAHAN': 'no label', 'TIPEHAK': 'no label', 'NIB': 'inline label - always visible', 'LUASPETA': 'no label', 'TIPEHAK_1': 'no label', 'TAHUN_1': 'no label', 'Nama_Pemil': 'no label', 'Tgl_Terbit': 'no label', 'Masa_Berla': 'no label', 'Sisa_Waktu': 'no label', 'Nomor_Hak': 'no label', 'Keterangan': 'no label', });
lyr_HGB_JOIN_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});