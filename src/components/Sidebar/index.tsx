import { useState, useEffect } from 'react';
import { useLocation, useNavigate, matchPath } from "react-router-dom";
import Drawer from '@mui/material/Drawer';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Avatar from '@mui/material/Avatar';

import logo from '../../assets/imgs/logo-cittua.png';
import SidebarItem from './SidebarItem';
import IconSelector from '../IconSelector';
import { requestLogout } from "../../services/authAPI";
import i18n from '../../utils/i18n';

const sidebarItems = [
	{
		id: 'tenants',
		itemIcon: 'Clipboard',
		itemText: i18n.t('tenants.pageTitle'),
		itemPath: '/tenants',
	},
	{
		id: 'users',
		itemIcon: 'User',
		itemText: i18n.t('users.pageTitle'),
		itemPath: '/users',
	}
	// TODO: Apresentar rotas abaixo quando estiverem prontas
	// {
	// 	id: 'profiles',
	// 	itemIcon: 'List',
	// 	itemText: i18n.t('profiles.pageTitle'),
	// 	itemPath: '/profiles',
	// },
	// {
	// 	id: 'access',
	// 	itemIcon: 'FaceSmile',
	// 	itemText: i18n.t('access.pageTitle'),
	// 	itemPath: '/access',
	// },
	// {
	// 	id: 'notifications',
	// 	itemIcon: 'MessageExclamation',
	// 	itemText: i18n.t('notifications.pageTitle'),
	// 	itemPath: '/notifications',
	// }
]

function Sidebar() {
	const location = useLocation()
	const navigate = useNavigate()
	const [selectedIndex, setSelectedIndex] = useState(sidebarItems.findIndex(element => element.itemPath === location.pathname))

	const onClickMenuItem = (index: number) => {
		setSelectedIndex(index);
		navigate(sidebarItems[index].itemPath);
	}

	//Checa o pathname no refresh e tela para garantir que a sidebar permanece selecionaa na rota correta em rotas como /path/id, /path/create, etc//
	useEffect(() => {
		sidebarItems.forEach((item, index) => {
			const match = matchPath({path: item.itemPath, end: false}, location.pathname)

			if (match !== null && (location.pathname !== '/')) {
				setSelectedIndex(index)
			}

		})
	}, [location])

	return (
		<div className={`c-sidebar theme--light`}>
			<Drawer
				variant='permanent'
				classes={{
					paper: 'sidebar'
				}}
			>
				<div className='c-sidebar__logo'>
					<img alt='Logo do Cittua' className='sidebar__logo' src={logo}></img>
				</div>
				<Divider classes={{root: 'sidebar__divider'}}/>
				<div className='c-sidebar__main-menu'>
					{sidebarItems.map((item, index) => (
						<SidebarItem
							key={index}
							props={{
								itemIndex: index,
								itemIcon: item.itemIcon,
								itemText: item.itemText,
								itemPath: item.itemPath,
								onClickFunction: onClickMenuItem,
								selectedIndex,
							}}
						/>
					))}
				</div>
				<Divider classes={{root: 'sidebar__divider sidebar__divider-margin'}}/>
				<div className='c-sidebar__sub-menu'>
					<ListItem
						classes={{root: 'sidebar-list-item'}}
					>
						<ListItemButton
							classes={{root: 'sidebar-item'}}
							onClick={requestLogout}
						>
							<ListItemAvatar classes={{root: 'sidebar-item__icon-wrapper'}}>
								<Avatar classes={{root: 'sidebar-item__icon'}}>
									<IconSelector 
										svg='ReturnArrow'
										classname='icon--sidebar-logout'
									/>
								</Avatar>
							</ListItemAvatar>
							<ListItemText 
								classes={{primary: 'sidebar-item__logout-text'}} 
								primary='Sair'
							/>
						</ListItemButton>
					</ListItem>
				</div>
			</Drawer>
		</div>
	)
}

export default Sidebar