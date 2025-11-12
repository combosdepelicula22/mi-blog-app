from flask import Flask, render_template, request, jsonify
from flask_sqlalchemy import SQLAlchemy
import os

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get('DATABASE_URL')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

# Modelo de ejemplo: Entrada de Blog
class Entrada(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    titulo = db.Column(db.String(200), nullable=False)
    contenido = db.Column(db.Text, nullable=False)
    medio_url = db.Column(db.String(500), nullable=True)  # Enlace a video, canción, etc.

    def to_dict(self):
        return {
            "id": self.id,
            "titulo": self.titulo,
            "contenido": self.contenido,
            "medio_url": self.medio_url
        }

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/entradas', methods=['GET'])
def get_entradas():
    entradas = Entrada.query.all()
    return jsonify([entrada.to_dict() for entrada in entradas])

@app.route('/api/entradas', methods=['POST'])
def add_entrada():
    data = request.get_json()
    entrada = Entrada(
        titulo=data['titulo'],
        contenido=data['contenido'],
        medio_url=data.get('medio_url', '')
    )
    db.session.add(entrada)
    db.session.commit()
    return jsonify(entrada.to_dict()), 201

@app.route('/api/entradas/<int:id>', methods=['PUT'])
def update_entrada(id):
    entrada = Entrada.query.get_or_404(id)
    data = request.get_json()
    entrada.titulo = data['titulo']
    entrada.contenido = data['contenido']
    entrada.medio_url = data.get('medio_url', '')
    db.session.commit()
    return jsonify(entrada.to_dict())

@app.route('/api/entradas/<int:id>', methods=['DELETE'])
def delete_entrada(id):
    entrada = Entrada.query.get_or_404(id)
    db.session.delete(entrada)
    db.session.commit()
    return '', 204

with app.app_context():
    db.create_all()

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=int(os.environ.get('PORT', 5000)))