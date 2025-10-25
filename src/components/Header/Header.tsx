import { useDispatch } from 'react-redux';
import { HeaderBlock, HeaderContainer, HeaderLink, HeaderToggleBlock, HeaderToggleControl } from './Header.styled';
import { toggleThemeAction } from '../../features/themeList';

export const Header = () => {
    const dispatch = useDispatch()

    return (
        <HeaderBlock>
            <HeaderContainer>
                <HeaderLink to="/">ToDo</HeaderLink>
                <HeaderLink to="/list">List</HeaderLink>
                <HeaderToggleBlock>
                    <HeaderToggleControl onClick={() => dispatch(toggleThemeAction())}>Dark/Light</HeaderToggleControl>
                </HeaderToggleBlock>
            </HeaderContainer>
        </HeaderBlock>
    );
}