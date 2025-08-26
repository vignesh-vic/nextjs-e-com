import React, { useCallback, useEffect, useState } from "react";
import Sidenavleft from "./Sidenavleft";
import authRoute from "@/authentication/authRoute";
import { useDispatch, useSelector } from "react-redux";
import { getNotifyApi, readNotifyApi } from "@/Api/getNotification";
import { setNotify } from "@/slices/NotificationSlice";
import RoundLoader from "@/components/ui/roundLoader";

const Notificationpage = () => {

  const { Notification } = useSelector((state) => state?.notifyState);
  const dispatch = useDispatch()
  const [isRead, setIsRead] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
      getNotification()
  }, [isRead])


  const getNotification = async () => {
    setIsLoading(true)
    try {
      const res = await getNotifyApi()
      dispatch(setNotify(res?.data))
    } catch (error) {
      console.log('error at getNotify', error);

    } finally {
      setIsLoading(false)
    }
  }

  const readNotify = useCallback(async (id) => {
    setIsLoading(true)

    try {
      const payload = { id: id, isRead: true }
      const res = await readNotifyApi(payload)
      setIsRead(res?.data)
    } catch (error) {
      console.log('error at getNotify', error);

    } finally {
      setIsLoading(false)

    }
  }
  )


  const formatData = (data) => {
    const date = new Date(data);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
  };


  return (
    <>
      <div className="flex gap-2  bg-gray-100 xl:p-5 ">
        <Sidenavleft />
        <div className="flex-1 px-5 xl:px-0 py-0 ">
          <div className="relative">
            <div className="flex-1 py-5 xl:py-3 gap-10  mx-auto">
              <div className="bg-gray flex-1 px-5 text-black  space-y-10">
                <div className="bg-white space-y-7 p-5 ">
                  {
                    isLoading ?
                      <RoundLoader />
                      :
                      Notification && Notification?.map((val, i) => {
                        return (
                          <div key={i}>
                            <div className="flex items-center gap-2 space-y-3">
                              <div className={`${val?.isRead ? 'bg-gray-50 border-b pointer-events-none' : 'cursor-pointer border border-slate-300 shadow-md  '}  px-5 py-2 space-y-1 flex-1 rounded-md`} onClick={() => { readNotify(val.id) }}>
                                <div className=" flex justify-between ">
                                  <div className={`flex ${val?.isRead ? 'text-gray-400' : 'font-bold py-3'} gap-5   text-[14px]`}>
                                    <p>{val?.title}</p>
                                  </div>

                                  <p className={`${val?.isRead ? 'text-gray-400' : 'font-bold py-3'}  text-xs`} >
                                    {
                                      formatData(val.createdOn)
                                    }
                                  </p>
                                </div>
                                {
                                  val?.isRead &&
                                  <p className="text-gray-400 text-[14px]">{val?.message}</p>
                                }
                              </div>
                            </div>
                          </div>
                        );
                      })
                  }
                  {Notification?.length == 0 && (
                    <>
                      <div className="flex justify-center items-center ">
                        <img
                          src="/notifi.jpg"
                          alt="notification"
                          className="h-56 w-56"
                        />
                      </div>
                      <p className="text-center">
                        No new notifications for you.
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default authRoute(Notificationpage);
