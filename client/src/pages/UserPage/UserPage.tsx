import { PageHeader } from "@/components/PageHeader/PageHeader";
import { UserProfileInfo } from "@/components/UserProfileInfo/UserProfileInfo";
import { UserStoreContext } from "@/store";
import { observer } from "mobx-react-lite";
import { useContext, useEffect } from "react";
import { useParams } from "react-router-dom";


export const UserPage = observer(() => {
    const { userStore } = useContext(UserStoreContext);
    const { userId } = useParams();

    useEffect(() => {
        userStore.fetchUserById(Number(userId));
    }, [])
    return (
        <>
            <PageHeader title="Страница профиля" >
            </PageHeader>
            {userStore.selectedUser &&
                <UserProfileInfo user={userStore.selectedUser} />
            }
        </>
    )
});