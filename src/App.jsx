import { Button, Checkbox, Input, Table, Modal, Spin, Typography, Space } from "antd";
import { useTodoAsync } from "./store/store";
import { useEffect, useState } from "react";
import "./App.css";

const { Title } = Typography;

const App = () => {
  const { data, isLoading, GetData, deleteUser, addUser, editUser, checkedUser } =
    useTodoAsync();

  const columns = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Age",
      dataIndex: "age",
      key: "age",
    },
    {
      title: "Address",
      dataIndex: "address",
      key: "address",
    },
    {
      title: "Actions",
      render: (_, elem) => (
        <Space>
          <Button danger size="small" onClick={() => deleteUser(elem.id)}>
            Delete
          </Button>
          <Button size="small" type="dashed" onClick={() => handleClickEdit(elem)}>
            Edit
          </Button>
          <Checkbox checked={elem.status} onChange={() => checkedUser(elem)} />
        </Space>
      ),
    },
  ];

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isModalEdit, setIsModalEdit] = useState(false);
  const [idx, setIdx] = useState(null);

  const [inpName, setInpName] = useState("");
  const [inpAge, setInpAge] = useState("");
  const [inpAddress, setInpAddress] = useState("");
  const [editName, setEditName] = useState("");
  const [editAge, setEditAge] = useState("");
  const [editAddress, setEditAddress] = useState("");

  const handleClickEdit = (elem) => {
    setIsModalEdit(true);
    setIdx(elem.id);
    setEditName(elem.name);
    setEditAge(elem.age);
    setEditAddress(elem.address);
  };

  const handleOk = () => setIsModalOpen(false);
  const handleCancel = () => setIsModalOpen(false);

  useEffect(() => {
    GetData();
  }, []);

  return (
    <div style={{ maxWidth: "1100px", margin: "auto", padding: "20px" }}>
      {/* Loading */}
      {isLoading && (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            margin: "30px 0",
          }}
        >
          <Spin size="large" tip="Loading..." />
        </div>
      )}

      {/* Add Modal */}
      <Modal
        title="Add User"
        open={isModalOpen}
        onOk={() => {
          addUser({
            id: Date.now(),
            name: inpName,
            age: inpAge,
            address: inpAddress,
          });
          handleOk();
          setInpName("");
          setInpAge("");
          setInpAddress("");
        }}
        onCancel={handleCancel}
      >
        <Input
          style={{ marginBottom: "10px" }}
          placeholder="Name"
          value={inpName}
          onChange={(e) => setInpName(e.target.value)}
        />
        <Input
          style={{ marginBottom: "10px" }}
          placeholder="Age"
          value={inpAge}
          onChange={(e) => setInpAge(e.target.value)}
        />
        <Input
          placeholder="Address"
          value={inpAddress}
          onChange={(e) => setInpAddress(e.target.value)}
        />
      </Modal>

      {/* Edit Modal */}
      <Modal
        title="Edit User"
        open={isModalEdit}
        onOk={() => {
          editUser({ id: idx, name: editName, age: editAge, address: editAddress });
          setIsModalEdit(false);
        }}
        onCancel={() => setIsModalEdit(false)}
      >
        <Input
          style={{ marginBottom: "10px" }}
          placeholder="Edit Name"
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
        />
        <Input
          style={{ marginBottom: "10px" }}
          placeholder="Edit Age"
          value={editAge}
          onChange={(e) => setEditAge(e.target.value)}
        />
        <Input
          placeholder="Edit Address"
          value={editAddress}
          onChange={(e) => setEditAddress(e.target.value)}
        />
      </Modal>

      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <Title level={2} style={{ margin: 0 }}>
          Todo List
        </Title>
        <Button type="primary" onClick={() => setIsModalOpen(true)}>
          + Add User
        </Button>
      </div>

      {/* Table */}
      <Table
        bordered
        pagination={{ pageSize: 5 }}
        dataSource={data.map((elem) => ({ ...elem, key: elem.id }))}
        columns={columns}
        rowClassName={(elem) => (elem.status ? "checkbox" : "")}
      />
    </div>
  );
};

export default App;
