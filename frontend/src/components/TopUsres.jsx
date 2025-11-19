import React, { useEffect, useState } from 'react'
import { api_base_url } from '../helper'
import Avatar from 'react-avatar';
import { useNavigate } from 'react-router-dom';

const TopUsres = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch(api_base_url + "/getAllUsers")
      .then(res => res.json())
      .then(data => {
        console.log(data.data);
        setData(data.data || []);
      })
      .catch(err => console.log("Fetch Error:", err));
  }, []);

  return (
    <div className="TopUsres pt-[20px] ml-[10px] flex items-center gap-[20px]">

      {data.length > 0 ? (
        data.map((user, index) => (
          user._id === localStorage.getItem("userId") ? null : (
            <div
              onClick={() => navigate(`/creatorProfile/${user._id}`)}
              key={index}
              className="userCon flex items-center justify-center flex-col"
            >
              <Avatar className="cursor-pointer" name={user.name} size="50" round="50%" />
              <p className='text-[13px] mt-1'>{user.name}</p>
            </div>
          )
        ))
      ) : (
        "No Users Yet!"
      )}

    </div>
  );
}

export default TopUsres;
