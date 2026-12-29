import axios from "axios";

const API_URL =
  "http://localhost:3000/api/graphql";

  const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `JWT ${token}`;
  }

  return config;
});

const handleGraphQLError = (response) => {
  if (response.data.errors?.length) {
    // alert(response.data.errors[0].message)
    throw new Error(response.data.errors[0].message);
  }

  return response.data.data;
};

export const login = async (email, password) => {
  const mutation = `
    mutation Login(
      $email: String!
      $password: String!
    ) {
      loginUser(
        email: $email
        password: $password
      ) {
        token
        user {
          id
          email
        }
      }
    }
  `;

  const response = await api.post("", {
    query: mutation,
    variables: {
      email,
      password,
    },
  });

  const data = handleGraphQLError(response);

  const { token, user } = data.loginUser;

  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));

  return user;
};

export async function fetchStudents() {
  const query = `
    query {
      Students {
        docs {
          id
          name
          email
          
        }
      }
    }
  `;

  const response = await fetch(API_URL, {
    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({ query })
  });

  if (!response.ok) {
    throw new Error("API request failed");
  }

  const result = await response.json();

  if (result.errors?.length) {
    throw new Error(result.errors[0].message);
  }

  return result.data.Students.docs;
}
// GET SINGLE STUDENT
export const getSingleStudent = async (id) => {
  // const query = `
  //   query GetStudent($id: String!) {
  //     Student(id: $id) {
  //       id
  //       name
  //       email
  //       course
  //       marks
  //     }
  //   }
  // `;
  const query = `
    query GetStudentDetails($id: String!) {
      Student(id: $id) {
        id
        name
        email
        course {
          id
          title
          duration
          teacher {
            id
            name
            subject
          }
        }
      }
    }
  `;

  const response = await axios.post(API_URL, {
    query,
    variables: { id },
  });

  if (response.data.errors) {
    throw new Error(response.data.errors[0].message);
  }

  return response.data.data.Student;
};



// UPDATE STUDENT
export const updateStudent = async (id, studentData) => {
  const mutation = `
    mutation UpdateStudent(
      $id: String!
      $name: String!
      $email: String!
      $marks: Float!
      $course: String!
    ) {
      updateStudent(
        id: $id
        data: {
          name: $name
          email: $email
          marks: $marks
          course: $course
        }
      ) {
        id
        name
        email
                course
                marks
      }
    }
  `;

  const response = await api.post("", {
    query: mutation,
    variables: {
      id,
      ...studentData,
    },
  });

  const data = handleGraphQLError(response);

  return data.updateStudent;
};


// DELETE SINGLE STUDENT
export const deleteStudent = async (id) => {
  const mutation = `
    mutation DeleteStudent($id: String!) {
      deleteStudent(id: $id) {
        id
        name
      }
    }
  `;

  const response = await api.post("", {
    query: mutation,
    variables: { id },
  });

  const data = handleGraphQLError(response);

  return data.deleteStudent;
};

export const createStudent = async (studentData) => {
  const mutation = `
    mutation CreateStudent(
      $name: String!
      $email: String!
      $marks: Float!
      $course: String!
    ) {
      createStudent(
        data: {
          name: $name
          email: $email
          marks: $marks
          course: $course
        }
      ) {
        id
        name
        email
        marks
        course
      }
    }
  `;

  const response = await axios.post(API_URL, {
    query: mutation,
    variables: studentData,
  });

  if (response.data.errors) {
    throw new Error(response.data.errors[0].message);
  }

  return response.data.data.createStudent;
};
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};