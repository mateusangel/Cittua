import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import Avatar from '@mui/material/Avatar';

import IconSelector from '../IconSelector';

type SidebarItemProps = {
  props: {
    itemIndex: number,
    itemIcon: string,
    itemText: string,
    itemPath: string,
    onClickFunction: (index: number) => void,
    selectedIndex: number,
  }
}

function SidebarItem({props}: SidebarItemProps) {
	return (
		<ListItem
      classes={{root: 'sidebar-list-item'}}
			onClick={() => props.onClickFunction(props.itemIndex)}
		>
      <ListItemButton
        classes={{root: 'sidebar-item'}}
        selected={props.selectedIndex === props.itemIndex}
      >
        <ListItemAvatar classes={{root: 'sidebar-item__icon-wrapper'}}>
          <Avatar classes={{root: 'sidebar-item__icon'}}>
            <IconSelector 
              svg={props.itemIcon}
              classname={'icon--sidebar'}
            />
          </Avatar>
        </ListItemAvatar>
        <ListItemText 
          classes={{primary: 'sidebar-item__text'}} 
          primary={props.itemText}
        />
      </ListItemButton>
		</ListItem>
	)
}

export default SidebarItem