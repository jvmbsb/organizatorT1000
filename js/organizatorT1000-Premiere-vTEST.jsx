function organizeProject() {
    var project = app.project;
    var bins = {
        "Sequências": null,
        "Imagens": null,
        "Áudios": null,
        "Vídeos": null,
        "Outros": null
    };

    for (var label in bins) {
        bins[label] = findOrCreateBin(label);
    }

    var itemsToOrganize = [];
    var root = project.rootItem;

    for (var i = 0; i < root.children.numItems; i++) {
        var item = root.children[i];
        if (item && item.type !== ProjectItemType.BIN) {
            itemsToOrganize.push(item);
        }
    }

    var count = 0;
    for (var j = 0; j < itemsToOrganize.length; j++) {
        if (categorizeAndMoveItem(itemsToOrganize[j], bins)) {
            count++;
        }
    }

    alert("Organização concluída! Total de itens organizados: " + count);
}

function findOrCreateBin(name) {
    var root = app.project.rootItem;
    for (var i = 0; i < root.children.numItems; i++) {
        var item = root.children[i];
        if (item.name === name && item.type === ProjectItemType.BIN) {
            return item;
        }
    }
    return root.createBin(name);
}

function categorizeAndMoveItem(item, bins) {
    var category = getMediaType(item);
    var targetBin = bins[category];
    if (targetBin) {
        moveItemToBin(item, targetBin);
        return true;
    }
    return false;
}

function getMediaType(item) {
    var path = item.getMediaPath().toLowerCase();
    var name = item.name.toLowerCase();

    // Arquivos externos
    if (path.match(/\.(jpg|jpeg|png|gif|bmp|tiff|tga|psd)$/)) return "Imagens";
    if (path.match(/\.(mp3|wav|aif|aiff)$/)) return "Áudios";
    if (path.match(/\.(mp4|mov|avi|mkv|m4v|mts|mxf)$/)) return "Vídeos";

    // Itens nativos do Premiere
    var nativos = [
        "adjustment layer",
        "bar and tone",
        "black video",
        "color matte",
        "universal counting leader",
        "transparent video"
    ];

    for (var i = 0; i < nativos.length; i++) {
        if (path.indexOf(nativos[i]) !== -1 || name === nativos[i]) {
            return "Outros";
        }
    }

    // Sequências
    return "Sequências";
}

function moveItemToBin(item, bin) {
    if (bin && item.parent !== bin) {
        try {
            item.moveBin(bin);
        } catch (err) {
            $.writeln("Erro ao mover item: " + item.name + " → " + bin.name);
        }
    }
}

app.enableQE();
organizeProject();