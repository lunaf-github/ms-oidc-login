        function signout() {
            axios({
                method: 'get',
                url: 'http://localhost:3000/auth/signout'
            })
            .then(response => {
                console.log("Signed out successfully");
            })
            .catch(err => {
                console.error("Logout failed", err);
            });
        }