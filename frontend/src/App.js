import { useState } from "react";
import { ethers } from "ethers";
import RentalABI from "./RentalABI.json";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

const CONTRACT_ADDRESS =
  "0x2952C645f558aF67656A50339E93db521054E242";

function App() {

  const [account, setAccount] = useState("");

  const [isOwner, setIsOwner] =
  useState(false);

  const [assets, setAssets] = useState([]);

  const [history, setHistory] = useState([]);

  const [balance, setBalance] = useState("0");

  const [name, setName] = useState("");

  const [price, setPrice] = useState("");

  const [deposit, setDeposit] =
    useState("");

  async function connectWallet() {

    try {

      if (!window.ethereum) {

        alert(
          "Vui lòng cài MetaMask"
        );

        return;
      }

      const accounts =
        await window.ethereum.request({
          method:
            "eth_requestAccounts",
        });

      const current =
         accounts[0];

      setAccount(current);

      if (
         current.toLowerCase()
        ===
        "0x5cf6a4C292F16cA91422F9e0dC25f1cc28bb9D3F"
        .toLowerCase()
) {
        setIsOwner(true);
      }else {
        setIsOwner(false);
}

      await loadAssets();

      await loadBalance();

      await loadHistory();

    } catch (err) {

      console.log(err);
    }
  }

  async function getContract() {

    const provider =
      new ethers.BrowserProvider(
        window.ethereum
      );

    const signer =
      await provider.getSigner();

    return new ethers.Contract(
      CONTRACT_ADDRESS,
      RentalABI,
      signer
    );
  }

  async function loadAssets() {

    const contract =
      await getContract();

    const count =
      Number(
        await contract.assetCount()
      );

    const list = [];

    for (
      let i = 1;
      i <= count;
      i++
    ) {

      const asset =
        await contract.getAsset(i);

      list.push({

        id:
          Number(asset[0]),

        name:
          asset[1],

        rentalPrice:
          ethers.formatEther(
            asset[2]
          ),

        deposit:
          ethers.formatEther(
            asset[3]
          ),

        owner:
          asset[4],

        renter:
          asset[5],

        rented:
          asset[6]
      });
    }

    setAssets(list);
  }

  async function loadBalance() {

    const contract =
      await getContract();

    const b =
      await contract.getMyBalance();

    setBalance(
      ethers.formatEther(b)
    );
  }

  async function loadHistory() {

    const contract =
      await getContract();

    const count =
      Number(
        await contract.getHistoryCount()
      );

    const list = [];

    for (
      let i = 0;
      i < count;
      i++
    ) {

      const h =
        await contract.getHistory(i);

      list.push({

        assetId:
          Number(h[0]),

        assetName:
          h[1],

        renter:
          h[2],

        rentalFee:
          ethers.formatEther(
            h[3]
          ),

        depositFee:
          ethers.formatEther(
            h[4]
          ),

        timestamp:
          new Date(
            Number(h[5]) * 1000
          ).toLocaleString()
      });
    }

    setHistory(list);
  }

  async function addAsset() {

    try {

      const contract =
        await getContract();

      const tx =
        await contract.addAsset(
          name,
          ethers.parseEther(
            price
          ),
          ethers.parseEther(
            deposit
          )
        );

      await tx.wait();

      alert(
        "Đã thêm tài sản"
      );

      setName("");

      setPrice("");

      setDeposit("");

      loadAssets();

    } catch (err) {

      console.log(err);
    }
  }

  async function rentAsset(
    asset
  ) {

    try {

      const total =
        Number(
          asset.rentalPrice
        ) +
        Number(
          asset.deposit
        );

      const contract =
        await getContract();

      const tx =
        await contract.rentAsset(
          asset.id,
          {
            value:
              ethers.parseEther(
                total.toString()
              )
          }
        );

      await tx.wait();

      alert(
        "Thuê thành công"
      );

      loadAssets();

      loadHistory();

      loadBalance();

    } catch (err) {

      console.log(err);
    }
  }

  async function returnAsset(
    id
  ) {

    try {

      const contract =
        await getContract();

      const tx =
        await contract.returnAsset(
          id
        );

      await tx.wait();

      alert(
        "Đã trả tài sản"
      );

      loadAssets();

    } catch (err) {

      console.log(err);
    }
  }

  async function withdraw() {

    try {

      const contract =
        await getContract();

      const tx =
        await contract.withdraw();

      await tx.wait();

      alert(
        "Đã rút tiền"
      );

      loadBalance();

    } catch (err) {

      console.log(err);
    }
  }
const myAssets =
  assets.filter(
    a =>
      account &&
      a.owner.toLowerCase()
      ===
      account.toLowerCase()
  );

const otherAssets =
  assets.filter(
    a =>
      !account ||
      a.owner.toLowerCase()
      !==
      account.toLowerCase()
  );

  return (

    <div className="hero">

         <center> <h1>
           🏠 Blockchain Rental Platform
          </h1></center> 

        <center><p>
           Nền tảng thuê tài sản phi tập trung bằng Smart Contract
        </p></center> 

          <div className="d-flex justify-content-between align-items-center">

        <div>

        <h1 className="display-5 fw-bold">
            🏠 RentalChain
       </h1>



</div>

<button
className="btn btn-light btn-lg"
onClick={connectWallet}
>
🦊 Kết nối ví
</button>

</div>

           <div className="wallet-box mb-4">

            <b style={{color:"#000"}}>
                  Ví đang kết nối:
              </b>

               <br/>

               <span style={{color:"#000"}}>
               {account || "Chưa kết nối"}
                 </span>

             </div>

      {isOwner && (

       <div className="row mb-4">

        <div className="col-md-3">
          <div className="card stat-card">
            <div className="card-body">
              <h3>
                {assets.length}
              </h3>
              <p>Tổng tài sản</p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card stat-card">
            <div className="card-body">
              <h3>
                {
                  assets.filter(
                    a =>
                    a.rented
                  ).length
                }
              </h3>
              <p>Đã thuê</p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card stat-card">  
            <div className="card-body">
              <h3>
                {balance}
              </h3>
              <p>
                Số dư ETH
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card stat-card">
            <div className="card-body">
              <button
                className="btn btn-warning"
                onClick={
                  withdraw
                }
              >
                Rút tiền
              </button>
            </div>
          </div>
        </div>

      </div>)}

      {isOwner && (

<div className="owner-panel mb-4">

        <h3>
          Thêm tài sản
        </h3>

        <input
          className="form-control mb-2"
          placeholder="Tên tài sản"
          value={name}
          onChange={(e)=>
            setName(
              e.target.value
            )
          }
        />

        <input
          className="form-control mb-2"
          placeholder="Giá thuê ETH"
          value={price}
          onChange={(e)=>
            setPrice(
              e.target.value
            )
          }
        />

        <input
          className="form-control mb-2"
          placeholder="Tiền cọc ETH"
          value={deposit}
          onChange={(e)=>
            setDeposit(
              e.target.value
            )
          }
        />

        <button
          className="btn btn-success"
          onClick={addAsset}
        >
          Thêm tài sản
        </button>

      </div>)}


      <h2 className="mb-4">

{
isOwner
?
"Tài sản của tôi"
:
"Tài sản có thể thuê"
}

</h2>

      <div className="row">

        {
(
isOwner
?
myAssets
:
otherAssets
).map(
          (asset)=>(
            <div
              className="col-md-4"
              key={asset.id}
            >
              <div className="card asset-card mb-4">

<img
className="asset-img"
src={`https://picsum.photos/500/300?random=${asset.id}`}
alt=""
/>

<div className="card-body">

                  <h4 className="fw-bold">
                      {asset.name}
                  </h4>

                  <p>
                    Giá thuê:
                    {" "}
                    {
                      asset.rentalPrice
                    }
                    {" "}ETH
                  </p>

                  <p>
                    Tiền cọc:
                    {" "}
                    {
                      asset.deposit
                    }
                    {" "}ETH
                  </p>

                  <p>
                    Chủ:
                    {" "}
                    {
                      asset.owner
                    }
                  </p>

                  <div className="mb-2">

                    <span
                     className={
                       asset.rented?
                       "badge bg-danger":
                       "badge bg-success"
                      }
                  >

                    {
                      asset.rented?
                       "Đã thuê":
                        "Có sẵn"
                    }

                    </span>

                    </div>

                  {
                    !asset.rented &&
                    !isOwner &&
                    (
                      <button
                        className="btn btn-primary"
                        onClick={()=>
                          rentAsset(
                            asset
                          )
                        }
                      >
                        Thuê ngay
                      </button>
                    )
                  }

                  {
                    asset.rented &&
                    asset.renter
                    .toLowerCase()
                    ===
                    account
                    .toLowerCase()
                    &&
                    (
                      <button
                        className="btn btn-danger ms-2"
                        onClick={()=>
                          returnAsset(
                            asset.id
                          )
                        }
                      >
                        Trả tài sản
                      </button>
                    )
                  }

                </div>
              </div>
            </div>
          )
        )}

      </div>

      {isOwner && (

<>

            <h2 className="mt-5">
                Lịch sử thuê
            </h2>

            <table
            className="table table-striped table-hover"
            >

        <thead>

        <tr>
          <th>ID</th>
          <th>Tài sản</th>
          <th>Người thuê</th>
          <th>Tiền thuê</th>
          <th>Tiền cọc</th>
          <th>Thời gian</th>
        </tr>

        </thead>

        <tbody>

        {history.map(
          (h,index)=>(
            <tr key={index}>
              <td>
                {h.assetId}
              </td>
              <td>
                {h.assetName}
              </td>
              <td>
                {h.renter}
              </td>
              <td>
                {h.rentalFee}
              </td>
              <td>
                {h.depositFee}
              </td>
              <td>
                {h.timestamp}
              </td>
            </tr>
          )
        )}

        </tbody>

      </table></>

)}
    </div>
  );
}

export default App;