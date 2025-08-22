import React from "react";
class My_example extends React.Component {
    // state = {
    //     name: 'eric',
    //     age: 18
    // }
    // handleChangeName = (event) => {
    //     this.setState({
    //         name: event.target.value
    //     })
    // }
    render() {
        let name = 'Thinh';
        return (
            <div>
                <input value={this.state.name} type="text" onChange={(event) => this.handleChangeName(event)} />

                Say helooo ...{this.state.name}
                I'm .. {this.state.age}
            </div>
        )
    }
}
export default My_example