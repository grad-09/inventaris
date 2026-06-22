import {
  Box,
  Button,
  Card,
  CardBody,
  CardHeader,
  CardTitle,
  Heading,
  Input,
  Text,
} from "@chakra-ui/react";
import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { TampilPesan } from "./services";

const PenggunaCreate = () => {
  const [namaKaryawan,setNamaKaryawan] = useState("");
  const [jabatanKaryawan,setJabatanKaryawan] = useState("");
  const [posisiKaryawan,setPosisiKaryawan] = useState("");
  const navigate = useNavigate();

  const handleTambah = async () => {
    const url="http://localhost/api/insertkaryawan.php";
    const body ={ namaKaryawan: namaKaryawan, jabatanKaryawan: jabatanKaryawan, posisiKaryawan: posisiKaryawan}
    try{
      const response = await axios.post(url, body);
      if(response.data.STATUS === "BERHASIL") {
        navigate("/dashboard/pengguna")
      }else{
        navigate("/dashboard/pengguna/tambah")
      }
    }catch(error){
      console.log(error);
    }
  };

  return (
    <>
      <Box
        display="flex"
        flexDirection="column"
        width="100dvw"
        height="100dvh"
        justifyContent="center"
        alignItems="center"
      >
        <Card.Root width="50dvw" shadowColor="bg.emphasized" shadow="lg">
          <CardHeader>
            <CardTitle>
              <Text>Form Tambah Karyawan</Text>
            </CardTitle>
          </CardHeader>
          <CardBody gapY="10px">
              <Input onChange={(e) =>setNamaKaryawan(e.target.value)} placeholder="Nama Karyawan" type="text"/>
              <Input onChange={(e) =>setJabatanKaryawan(e.target.value)} placeholder="Jabatan Karyawan" type="text"/>
              <Input onChange={(e) =>setPosisiKaryawan(e.target.value)} placeholder="Posisi Karyawan" type="text"/>
              <Button onClick={()=>{handleTambah()}}  backgroundColor="teal" color="white" borderRadius="10px">
              <Text>Tambah Karyawan</Text>
              </Button>
              <Button
              as={Link}
              to="/dashboard/pengguna"
              variant="outline"
              borderRadius="10px"
              >
              <Text>Kembali</Text>
            </Button>
          </CardBody>
        </Card.Root>
      </Box>
    </>
  );
};

export default PenggunaCreate;
