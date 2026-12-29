class ExportHandler{
  Export(filetype="xls")
  {
    console.log('Export:', filetype);
  }
}


const exportHandler = new ExportHandler();

exportHandler.Export();
