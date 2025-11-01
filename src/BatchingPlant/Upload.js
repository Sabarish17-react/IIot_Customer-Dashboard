import React, { useState } from "react";
import { Button, Modal, Grid, Paper, Typography } from "@mui/material";
import { Box } from "@mui/system";
import Upload from "@mui/icons-material/FileUploadOutlined";
import FileIcon from "@mui/icons-material/InsertDriveFileOutlined";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import CloseIcon from "@mui/icons-material/HighlightOffOutlined";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "50%",
  bgcolor: "background.paper",
  borderRadius: "5px",
  boxShadow: 24,
};

const UploadModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [loadingStatus, setLoadingStatus] = useState("idle");
  const [openUpload, setOpenUpload] = useState(false);

  const handleClickUpload = () => {
    setOpenUpload(true);
  };

  const handleCloseUpload = () => {
    setOpenUpload(false);
  };

  const handleOpen = () => {
    setIsOpen(true);
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleFilesDrop = (event) => {
    event.preventDefault();
    const files = event.dataTransfer.files;
    handleFilesSelection(files);
  };

  const handleFilesSelection = (files) => {
    const fileList = Array.from(files);
    setSelectedFiles((prevSelectedFiles) => [
      ...prevSelectedFiles,
      ...fileList,
    ]);
  };

  const handleRemoveFile = (file) => {
    setSelectedFiles((prevSelectedFiles) =>
      prevSelectedFiles.filter((f) => f !== file)
    );
  };

  const handleFileInputChange = (event) => {
    const files = event.target.files;
    handleFilesSelection(files);
  };

  const handleUpload = () => {
    setLoadingStatus("uploading");

    const totalFiles = selectedFiles.length;
    console.log(selectedFiles);

    // Perform the upload logic here
    // You can use APIs like fetch or axios to send the files to the server
    // Once the upload is completed, you can set the loading status to 'completed'

    // Simulating an asynchronous upload
    setTimeout(() => {
      setLoadingStatus("completed");
    }, 2000);
  };

  return (
    <>
      <Button onClick={handleOpen}>Open Modal</Button>

      <Modal open={isOpen} onClose={handleClose}>
        <Box sx={style}>
          <Paper sx={{ pl: 5, pr: 5 }}>
            <Grid container sx={{ height: 650 }}>
              <Grid
                item
                xs={12}
                sx={{
                  height: "10%",
                  p: 1,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mt: 1,
                }}
              >
                <Typography
                  sx={{
                    textAlign: "left",
                    fontSize: "2rem",
                    fontWeight: "bold",
                    color: "#003366",
                  }}
                >
                  Upload Files
                </Typography>
                <CloseIcon
                  onClick={handleClose}
                  sx={{
                    width: 35,
                    height: 35,
                    cursor: "pointer",
                    color: "#003366",
                    "&:hover": { color: "rgb(0, 51, 102,0.5)" },
                  }}
                />
              </Grid>
              <Grid
                item
                xs={12}
                sx={{ display: "flex", height: "75%", p: 1, mt: 1 }}
              >
                <Grid
                  item
                  xs={6}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={handleFilesDrop}
                  sx={{
                    width: 80,
                    height: "100%",
                    border: "5px dashed rgb(63,114,175,0.4)",
                    borderRadius: "5px",
                    display: "flex",
                    justifyContent: "space-evenly",
                    flexDirection: "column",
                    alignItems: "center",
                    p: 2,
                  }}
                >
                  <Upload sx={{ width: 130, height: 130, opacity: 0.5 }} />
                  <Typography
                    sx={{
                      height: 10,
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                    }}
                  >
                    Drag and drop files here, or
                  </Typography>
                  <Button
                    variant="contaained"
                    component="label"
                    htmlFor="fileInput"
                    sx={{
                      textTransform: "capitalize",
                      backgroundColor: "#003366",
                      color: "white",
                      borderRadius: "5px",
                      width: 150,
                      height: 40,
                      "&:hover": { backgroundColor: "rgb(0, 51, 102,0.5)" },
                    }}
                  >
                    <input
                      style={{ display: "none" }}
                      type="file"
                      id="fileInput"
                      accept="*"
                      onChange={handleFileInputChange}
                      multiple
                    />
                    browse files
                  </Button>
                </Grid>
                <Grid
                  item
                  xs={6}
                  sx={{
                    pl: 2,
                    pt: "5px",
                  }}
                >
                  <Grid
                    item
                    xs={12}
                    sx={{
                      display: "flex",
                      justifyContent: "flex-start",
                      alignItems: "center",
                    }}
                  >
                    <Typography
                      sx={{ fontSize: 20, fontWeight: "bold", mb: "5px" }}
                    >
                      Selected Files
                    </Typography>
                  </Grid>
                  <Grid
                    item
                    xs={12}
                    sx={{
                      height: "91%",
                      overflowY: "scroll",
                    }}
                  >
                    {selectedFiles.map((file, index) => (
                      <Grid
                        item
                        xs={12}
                        sx={{
                          display: "flex",
                          justifyContent: "flex-start",
                          alignItems: "center",
                          pl: 2,
                          ml: 5,
                          border: "1px solid rgb(0,0,0,0.15)",
                          pt: "3px",
                          pb: "3px",
                          borderRadius: "5px",
                          mb: 2,
                        }}
                      >
                        <FileIcon sx={{ mr: 1, opacity: 0.6 }} />
                        <Typography
                          key={index}
                          sx={{ fontSize: 18, textTransform: "capitalize" }}
                        >
                          {file.name}
                        </Typography>
                        <CloseIcon
                          onClick={() => handleRemoveFile(file)}
                          sx={{
                            width: 18,
                            height: 18,
                            cursor: "pointer",
                            marginLeft: "auto",
                          }}
                        />
                      </Grid>
                    ))}
                  </Grid>
                </Grid>
              </Grid>

              <Grid
                item
                xs={12}
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: "15%",
                  p: 1,
                }}
              >
                <Button
                  onClick={() => {
                    handleUpload();
                    handleClickUpload();
                  }}
                  sx={{
                    textTransform: "capitalize",
                    backgroundColor: "#003366",
                    color: "white",
                    borderRadius: "5px",
                    width: 150,
                    height: 40,
                    "&:hover": { backgroundColor: "rgb(0, 51, 102,0.5)" },
                  }}
                  disabled={selectedFiles.length === 0}
                >
                  Upload
                </Button>
              </Grid>
            </Grid>

            <Grid item xs={12}>
              {loadingStatus === "uploading" && (
                <Snackbar
                  open={openUpload}
                  autoHideDuration={6000}
                  onClose={handleCloseUpload}
                  anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                >
                  <Alert
                    onClose={handleCloseUpload}
                    severity="info"
                    sx={{ width: "100%" }}
                  >
                    Uploading files...
                  </Alert>
                </Snackbar>
              )}
              {loadingStatus === "completed" && (
                <Snackbar
                  open={openUpload}
                  autoHideDuration={6000}
                  onClose={handleCloseUpload}
                  anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                >
                  <Alert
                    onClose={handleCloseUpload}
                    severity="success"
                    sx={{ width: "100%" }}
                  >
                    All files uploaded successfully.
                  </Alert>
                </Snackbar>
              )}
            </Grid>
          </Paper>
        </Box>
      </Modal>
    </>
  );
};

export default UploadModal;
