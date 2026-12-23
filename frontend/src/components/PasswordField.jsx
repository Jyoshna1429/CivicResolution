import { useState } from 'react'
import { TextField, InputAdornment, IconButton } from '@mui/material'
import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'
import LockOutlined from '@mui/icons-material/LockOutlined'

export default function PasswordField(props) {
    const [show, setShow] = useState(false)

    return (
        <TextField
            {...props}
            type={show ? 'text' : 'password'}
            slotProps={{
                input: {
                    startAdornment: (
                        <InputAdornment position="start">
                            <LockOutlined fontSize="small" />
                        </InputAdornment>
                    ),
                    endAdornment: (
                        <InputAdornment position="end">
                            <IconButton
                                aria-label={show ? 'Hide password' : 'Show password'}
                                onClick={() => setShow((s) => !s)}
                                onMouseDown={(e) => e.preventDefault()}
                                edge="end"
                            >
                                {show ? <VisibilityOff /> : <Visibility />}
                            </IconButton>
                        </InputAdornment>
                    ),
                },
            }}
        />
    )
}