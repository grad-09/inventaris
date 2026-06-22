import {
  Box,
  Button,
  CloseButton,
  Dialog,
  Heading,
  Portal,
  Select,
  Table,
  Text,
  createListCollection,
} from "@chakra-ui/react";
import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Pengguna = () => {
  const [user, setUser] = useState([]);

  const selectPengguna = async () => {
    const url="http://localhost/api/readkaryawan.php";
    try{
      const response = await axios.get(url);
      setUser(response.data["DATA"]);
    }catch(error){
      console.log(error);
    }
  };
  const handleHapus = async (id) => {};
  
  useEffect(() => {
    selectPengguna();
  }, []);

  return (
    <>
      <Heading size="xl" textAlign="center" padding="10px">
        Tabel Karyawan
      </Heading>

      <Box padding="10px">
        <Button as={Link} to="tambah" variant="solid" bgColor="teal">
          Tambah Karyawan
        </Button>
      </Box>
      <Table.Root>
        <Table.Header>
          <Table.Row>
            <Table.ColumnHeader>idKaryawan</Table.ColumnHeader>
            <Table.ColumnHeader>Nama Karywan</Table.ColumnHeader>
            <Table.ColumnHeader>Jabatan</Table.ColumnHeader>
            <Table.ColumnHeader>Posisi</Table.ColumnHeader>
            <Table.ColumnHeader>Aksi</Table.ColumnHeader>
            
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {user.map((item, index) => (
            <Table.Row key={item.idKaryawan}>
              <Table.Cell>{index + 1}</Table.Cell>
              <Table.Cell>{item.namaKaryawan}</Table.Cell>
              <Table.Cell>{item.jabatanKaryawan}</Table.Cell>
              <Table.Cell>{item.posisiKaryawan}</Table.Cell>
              <Table.Cell>
                <Button
                  as={Link}
                  to={`update/${item.idKaryawan}`}
                  margin="2px"
                  bgColor="blue.400"
                >
                  Ubah
                </Button>

                <Dialog.Root>
                  <Dialog.Trigger asChild>
                    <Button margin="2px" bgColor="red.400">
                      Hapus
                    </Button>
                  </Dialog.Trigger>
                  <Portal>
                    <Dialog.Backdrop />
                    <Dialog.Positioner>
                      <Dialog.Content>
                        <Dialog.Header>
                          <Dialog.Title>Konfirmasi Hapus</Dialog.Title>
                        </Dialog.Header>
                        <Dialog.Body>
                          <Text>
                            Apakah Anda yakin hapus data {item.namaKaryawan} ?
                          </Text>
                        </Dialog.Body>
                        <Dialog.Footer>
                          <Dialog.ActionTrigger asChild>
                            <Button bgColor="red.500">Hapus</Button>
                          </Dialog.ActionTrigger>
                        </Dialog.Footer>
                      </Dialog.Content>
                    </Dialog.Positioner>
                  </Portal>
                </Dialog.Root>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
    </>
  );
};

export default Pengguna;
