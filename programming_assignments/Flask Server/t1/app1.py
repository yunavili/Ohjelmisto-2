from flask import Flask

app = Flask(__name__)

def if_prime(number):
    if number <2:
        return False
        

    for i in range(2, number):
        if number % i == 0:
            return False
    return True

@app.route("/prime_number/<int:number>")
def prime_number(number):
    num = int(number)
    return {
        "Number": num,
        "isPrime": if_prime(num)
    }

if __name__ == "__main__":
    app.run(use_reloader=True, host="127.0.0.1", port=3000)
