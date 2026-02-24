import { RouterProvider } from 'react-router'
import { appRouter } from './app.router'

const MyShopApp = () => {
    return (
        <>
            <RouterProvider router={appRouter} />
        </>
    )
}

export default MyShopApp
