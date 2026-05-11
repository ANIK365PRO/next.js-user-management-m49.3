"use client";
import {FloppyDisk} from "@gravity-ui/icons";
import {
  Button,
  Description,
  FieldError,
  FieldGroup,
  Fieldset,
  Form,
  Input,
  Label,
  TextArea,
  TextField,
} from "@heroui/react";
import { redirect } from "next/navigation";

const NewUserPage = () => {
    
    const onSubmit = async(e) => {
        e.preventDefault()

        const formData = new FormData(e.target)
        const newUser = Object.fromEntries(formData.entries())
        console.log('user form data: ', formData, newUser)

        // Todo: send new user data to the server
        const req = await fetch('http://localhost:8000/users',{
            method: 'POST',
            headers: {
                'Content-Type' : ' application/json'
            },
            body: JSON.stringify(newUser)
        })
        const res = await req.json()
        console.log(res, 'created user')

        if(res.success){
            alert('user add successfully')
            redirect('/users')
        }

    }


    return (
        <div className="mx-auto my-auto">
            <h2>Create a New User: </h2>

            <Form className="w-full mt-10" onSubmit={onSubmit}>
                <Fieldset>
                    <Fieldset.Legend>Profile Settings</Fieldset.Legend>
                    {/* <Description>Update your profile information.</Description> */}
                    <FieldGroup>

                        <TextField
                            isRequired
                            name="name"
                            validate={(value) => {
                            if (value.length < 3) {
                                return "Name must be at least 3 characters";
                            }
                            return null;
                            }}
                        >
                            <Label>Name</Label>
                            <Input placeholder="John Doe" />
                            <FieldError />
                        </TextField>

                        <TextField isRequired name="email" type="email">
                            <Label>Email</Label>
                            <Input placeholder="john@example.com" />
                            <FieldError />
                        </TextField>
                    
                    </FieldGroup>
                    <Fieldset.Actions>
                        <Button type="submit">
                            <FloppyDisk />
                           Crate User
                        </Button>
                        <Button type="reset" variant="secondary">
                            Cancel
                        </Button>
                    </Fieldset.Actions>
                </Fieldset>
            </Form>
        </div>
    );
};

export default NewUserPage;