function getFilePath(){
	var fdr = Folder.selectDialog("Please select SCRIP FOLDER...");
	return fdr.fsName;
	}

function callScript(fl){
    $.level = 0;
	try {
		$.evalFile (fl);
		} catch(e) {
			alert (e);
			}
	}

function getFiles(pth) {
	var fls = Folder(pth).getFiles("*.jsx");
	var ar = [];
	for (var i=0;i<fls.length;i++) ar.push(decodeURI(fls[i].name));
	return ar.join(",");
	}
