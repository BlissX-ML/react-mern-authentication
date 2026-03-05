import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Link } from "react-router-dom";
import { Form, Button, Row, Col } from "react-bootstrap";

import { toast } from "react-toastify";
import { useUpdateMutation } from "../slices/userApiSlice";

import FormContainer from "../components/FormContainer";
import Loader from "../components/Loader";
import { setCredentials } from "../slices/authSlice";

export default function ProfileScreen() {
	const { userInfo } = useSelector((state) => state.auth);
	const [updateApi, { isLoading }] = useUpdateMutation();

	// 修复1：用 userInfo 直接初始化本地状态，避免 useEffect 同步问题
	const [name, setName] = useState(userInfo?.name || "");
	const [email, setEmail] = useState(userInfo?.email || "");
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");

	const dispatch = useDispatch();

	// 修复2：修改 useEffect 依赖为整个 userInfo，确保对象变化时触发
	useEffect(() => {
		if (userInfo) {
			setName(userInfo.name);
			setEmail(userInfo.email);
		}
	}, [userInfo]); // 关键：依赖是整个 userInfo，不是单个属性

	const submitHandler = async (e) => {
		e.preventDefault();
		if (password !== confirmPassword || !password || !confirmPassword) {
			toast.error("passwords do not match");
			return;
		} else {
			try {
				const res = await updateApi({
					name,
					email,
					password,
				}).unwrap();
				dispatch(setCredentials({ ...res }));

				// 同步更新本地状态（双重保障）
				setName(res.name);
				setEmail(res.email);

				toast.success("Profile Successful");
			} catch (error) {
				toast.error(error.error);
			}
		}
	};

	return (
		<FormContainer>
			<h1>Update Profile</h1>
			<Form onSubmit={submitHandler}>
				<Form.Group className="my-2" controlId="name">
					<Form.Label>Name</Form.Label>
					<Form.Control
						type="name"
						placeholder="Enter Name"
						value={name}
						onChange={(e) => setName(e.target.value)}
					></Form.Control>
				</Form.Group>

				<Form.Group className="my-2" controlId="email">
					<Form.Label>Email Address</Form.Label>
					<Form.Control
						type="email"
						placeholder="Enter Email"
						value={email}
						onChange={(e) => setEmail(e.target.value)}
					></Form.Control>
				</Form.Group>

				<Form.Group className="my-2" controlId="password">
					<Form.Label>Email Password</Form.Label>
					<Form.Control
						type="password"
						placeholder="Enter Password"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
					></Form.Control>
				</Form.Group>

				<Form.Group className="my-2" controlId="confirmPassword">
					<Form.Label>Confirm Password</Form.Label>
					<Form.Control
						type="confirmPassword"
						placeholder="Confirm Password"
						value={confirmPassword}
						onChange={(e) => setConfirmPassword(e.target.value)}
					></Form.Control>
				</Form.Group>

				<Button type="submit" variant="primary" className="mt-3">
					Update
				</Button>

				{isLoading && <Loader />}

				<Row className="py-3">
					<Col>
						Already have an account?
						<Link to="/login">Login</Link>
					</Col>
				</Row>
			</Form>
		</FormContainer>
	);
}
