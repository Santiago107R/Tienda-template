import { Outlet } from 'react-router'
import CustomHeader from '../../components/custom/CustomHeader';
import CustomFooter from '../../components/custom/CustomFooter';

const ShopLayout = () => {
    return (
        <div className='bg-[#F4F4F4] dark:bg-[#0a0a0a]'>
            <CustomHeader title='Tienda'/>
            <Outlet />
            <CustomFooter title='Tienda' description=' © 2024 Tienda. Todos los derechos reservados.' />
        </div>
    )
}

export default ShopLayout
