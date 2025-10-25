import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { FormControl, FormBlock, FormField, FormLabel, FormWrapper } from './Form.styled';

import plusIcon from '../../assets/images/plus.png'

export const Form = (props: { createNewToDo: Function }) => {
    const notify = () => toast('Новая задача добавлена!', {
        position: 'bottom-right',
    });
    const [text, setText] = useState<string>('');

    const formSubmit = (event: React.SyntheticEvent) => {
        event.preventDefault()
        if (text) {
            props.createNewToDo(text);
            setText('');
        }
    }

    return (
        <FormWrapper>
            <FormBlock action="#" onSubmit={formSubmit}>
                <FormLabel>
                    <FormField
                        value={text}
                        type="text"
                        onChange={(e) => setText(e.target.value)}
                    />
                    <FormControl onClick={notify} icon={plusIcon} />
                    <ToastContainer />
                </FormLabel>
            </FormBlock>
        </FormWrapper>
    );
}