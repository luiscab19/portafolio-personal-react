const projects = [
  {
    id: 'mineria',
    title: 'Práctica Minería de Datos',
    desc: 'Proyecto de minería de datos implementando algoritmos de clasificación y clustering con Python.',
    images: [
      '/src/photo/MINERIA/MINERIA1.png',
      '/src/photo/MINERIA/MINERIA2.png',
      '/src/photo/MINERIA/MINERIA3.png',
      '/src/photo/MINERIA/MINERIA4.png',
      '/src/photo/MINERIA/MINERIA5.png'
    ],
    videos: ['/src/video/MINERIA/MINERIA.mp4'],
    snippet: `# Ejemplo - limpieza de datos con Python
import pandas as pd
import numpy as np
from sklearn.preprocessing import StandardScaler
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier

# Cargar datos
df = pd.read_csv('datos.csv')

# Limpieza de datos
df = df.dropna()
df = df.drop_duplicates()

# Preparación de características
X = df.drop('target', axis=1)
y = df['target']

# Escalado de características
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# División de datos
X_train, X_test, y_train, y_test = train_test_split(
    X_scaled, y, test_size=0.2, random_state=42
)

# Entrenamiento del modelo
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X_train, y_train)

# Evaluación
accuracy = model.score(X_test, y_test)
print(f'Precisión del modelo: {accuracy:.2%}')`,
    github: 'https://github.com/luiscab19/PRACTICA-MINERIA.git'
  },
  {
    id: 'matriz',
    title: 'Matriz de Clientes Web',
    desc: 'Aplicación web para gestión de clientes con generación de matrices dinámicas.',
    images: [
      '/src/photo/MATRIZ/MATRIZ1.png',
      '/src/photo/MATRIZ/MATRIZ2.png'
    ],
    videos: ['/src/video/MATRIZ/MATRIZ.mp4'],
    snippet: `// Ejemplo React - componente de matriz
import React, { useState } from 'react';

function MatrixGenerator({ size }) {
  const [matrix, setMatrix] = useState(
    Array(size).fill().map(() => Array(size).fill(0))
  );

  const generateRandomMatrix = () => {
    const newMatrix = matrix.map(row => 
      row.map(() => Math.floor(Math.random() * 100))
    );
    setMatrix(newMatrix);
  };

  const calculateDeterminant = () => {
    // Implementación del cálculo del determinante
    return matrix.reduce((det, row, i) => {
      return det + (i % 2 === 0 ? 1 : -1) * row[i];
    }, 0);
  };

  return (
    <div className="matrix-container">
      <h3>Matriz {size}x{size}</h3>
      <button onClick={generateRandomMatrix}>
        Generar Matriz Aleatoria
      </button>
      <div className="matrix-display">
        {matrix.map((row, i) => (
          <div key={i} className="matrix-row">
            {row.map((cell, j) => (
              <span key={j} className="matrix-cell">{cell}</span>
            ))}
          </div>
        ))}
      </div>
      <p>Determinante: {calculateDeterminant()}</p>
    </div>
  );
}

export default MatrixGenerator;`,
    github: 'https://github.com/luiscab19/PROYECTO-CLIENTES-WEB.git'
  },
  {
    id: 'qr',
    title: 'Sistema QR con IA',
    desc: 'Aplicación que integra generación y reconocimiento de códigos QR con inteligencia artificial.',
    images: [
      '/src/photo/QR/QR1.png',
      '/src/photo/QR/QR2.png',
      '/src/photo/QR/QR3.png',
      '/src/photo/QR/QR4.png'
    ],
    videos: ['/src/video/QR/QR.mp4'],
    snippet: `# Generación y reconocimiento de QR con Python
import qrcode
import cv2
from pyzbar.pyzbar import decode
import numpy as np

class QRSystem:
    def __init__(self):
        self.qr = qrcode.QRCode(
            version=1,
            error_correction=qrcode.constants.ERROR_CORRECT_H,
            box_size=10,
            border=4,
        )
    
    def generate_qr(self, data, filename='qr_code.png'):
        """Genera un código QR"""
        self.qr.add_data(data)
        self.qr.make(fit=True)
        
        img = self.qr.make_image(fill_color="black", back_color="white")
        img.save(filename)
        print(f'QR generado: {filename}')
        return img
    
    def read_qr(self, image_path):
        """Lee un código QR de una imagen"""
        image = cv2.imread(image_path)
        decoded_objects = decode(image)
        
        results = []
        for obj in decoded_objects:
            results.append({
                'data': obj.data.decode('utf-8'),
                'type': obj.type,
                'rect': obj.rect,
                'polygon': obj.polygon
            })
        
        return results
    
    def analyze_qr_pattern(self, image_path):
        """Analiza patrones en el código QR"""
        image = cv2.imread(image_path, cv2.IMREAD_GRAYSCALE)
        
        # Detección de bordes
        edges = cv2.Canny(image, 100, 200)
        
        # Detección de contornos
        contours, _ = cv2.findContours(
            edges, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE
        )
        
        analysis = {
            'total_contours': len(contours),
            'image_size': image.shape,
            'edge_density': np.sum(edges > 0) / edges.size
        }
        
        return analysis

# Uso del sistema
qr_system = QRSystem()
qr_system.generate_qr('https://github.com/luiscab19', 'mi_qr.png')
result = qr_system.read_qr('mi_qr.png')
analysis = qr_system.analyze_qr_pattern('mi_qr.png')

print('Datos leídos:', result)
print('Análisis:', analysis)`,
    github: 'https://github.com/luiscab19/QR_IA.git'
  },
  {
    id: 'recetas',
    title: 'Recetas Frameworks',
    desc: 'Aplicación web de recetas desarrollada con múltiples frameworks JavaScript.',
    images: [
      '/src/photo/RECETAS/RECETAS1.png',
      '/src/photo/RECETAS/RECETAS2.png',
      '/src/photo/RECETAS/RECETAS3.png',
      '/src/photo/RECETAS/RECETAS4.png'
    ],
    videos: ['/src/video/RECETAS/RECETAS.mp4'],
    snippet: `// Ejemplo React - Gestión de recetas
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function RecipeManager() {
  const [recipes, setRecipes] = useState([]);
  const [newRecipe, setNewRecipe] = useState({
    title: '',
    ingredients: '',
    instructions: '',
    category: ''
  });

  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
    try {
      const response = await axios.get('/api/recipes');
      setRecipes(response.data);
    } catch (error) {
      console.error('Error fetching recipes:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/recipes', newRecipe);
      setNewRecipe({ title: '', ingredients: '', instructions: '', category: '' });
      fetchRecipes();
    } catch (error) {
      console.error('Error adding recipe:', error);
    }
  };

  const deleteRecipe = async (id) => {
    try {
      await axios.delete(\`/api/recipes/\${id}\`);
      fetchRecipes();
    } catch (error) {
      console.error('Error deleting recipe:', error);
    }
  };

  const calculateNutrition = (ingredients) => {
    // Cálculo nutricional básico
    const nutrition = {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0
    };
    
    ingredients.split(',').forEach(ingredient => {
      // Lógica de cálculo nutricional
      nutrition.calories += Math.random() * 100;
      nutrition.protein += Math.random() * 10;
    });
    
    return nutrition;
  };

  return (
    <div className="recipe-manager">
      <h2>Gestor de Recetas</h2>
      
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Título de la receta"
          value={newRecipe.title}
          onChange={(e) => setNewRecipe({...newRecipe, title: e.target.value})}
          required
        />
        
        <textarea
          placeholder="Ingredientes (separados por comas)"
          value={newRecipe.ingredients}
          onChange={(e) => setNewRecipe({...newRecipe, ingredients: e.target.value})}
          required
        />
        
        <button type="submit">Agregar Receta</button>
      </form>

      <div className="recipes-grid">
        {recipes.map(recipe => (
          <div key={recipe.id} className="recipe-card">
            <h3>{recipe.title}</h3>
            <p><strong>Categoría:</strong> {recipe.category}</p>
            
            <div className="nutrition-info">
              <h4>Información Nutricional:</h4>
              {Object.entries(calculateNutrition(recipe.ingredients)).map(([key, value]) => (
                <p key={key}>{key}: {value.toFixed(1)}</p>
              ))}
            </div>
            
            <button onClick={() => deleteRecipe(recipe.id)}>
              Eliminar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecipeManager;`,
    github: 'https://github.com/luiscab19/RECETAS-FRAMEWORKS.git'
  },
  {
    id: 'tiempos',
    title: 'Time Visualizer',
    desc: 'Visualizador de datos temporales con gráficos interactivos desarrollado en Angular.',
    images: [
      '/src/photo/TIEMPOS/TIEMPOS1.png',
      '/src/photo/TIEMPOS/TIEMPOS2.png',
      '/src/photo/TIEMPOS/TIEMPOS3.png',
      '/src/photo/TIEMPOS/TIEMPOS4.png'
    ],
    videos: ['/src/video/TIEMPOS/TIEMPOS.mp4'],
    snippet: `// Ejemplo Angular - Componente de visualización de tiempo
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { TimeDataService } from '../services/time-data.service';
import { Subscription } from 'rxjs';

Chart.register(...registerables);

@Component({
  selector: 'app-time-visualizer',
  templateUrl: './time-visualizer.component.html',
  styleUrls: ['./time-visualizer.component.css']
})
export class TimeVisualizerComponent implements OnInit, OnDestroy {
  timeData: any[] = [];
  chart: any;
  private dataSubscription: Subscription;

  constructor(private timeDataService: TimeDataService) {}

  ngOnInit(): void {
    this.loadTimeData();
    this.initializeChart();
  }

  ngOnDestroy(): void {
    if (this.dataSubscription) {
      this.dataSubscription.unsubscribe();
    }
    if (this.chart) {
      this.chart.destroy();
    }
  }

  loadTimeData(): void {
    this.dataSubscription = this.timeDataService.getTimeData()
      .subscribe({
        next: (data) => {
          this.timeData = data;
          this.updateChart();
        },
        error: (error) => {
          console.error('Error loading time data:', error);
        }
      });
  }

  initializeChart(): void {
    const ctx = document.getElementById('timeChart') as HTMLCanvasElement;
    
    this.chart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: [],
        datasets: [{
          label: 'Datos Temporales',
          data: [],
          borderColor: '#8B5CF6',
          backgroundColor: 'rgba(139, 92, 246, 0.1)',
          borderWidth: 2,
          fill: true,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'top',
          },
          title: {
            display: true,
            text: 'Visualización de Series de Tiempo'
          },
          tooltip: {
            mode: 'index',
            intersect: false
          }
        },
        scales: {
          x: {
            type: 'time',
            time: {
              unit: 'day',
              displayFormats: {
                day: 'MMM D'
              }
            },
            title: {
              display: true,
              text: 'Fecha'
            }
          },
          y: {
            title: {
              display: true,
              text: 'Valor'
            },
            beginAtZero: true
          }
        }
      }
    });
  }

  updateChart(): void {
    if (this.chart && this.timeData.length > 0) {
      const labels = this.timeData.map(item => item.timestamp);
      const values = this.timeData.map(item => item.value);

      this.chart.data.labels = labels;
      this.chart.data.datasets[0].data = values;
      this.chart.update();
    }
  }

  filterByDateRange(startDate: Date, endDate: Date): void {
    const filteredData = this.timeData.filter(item => {
      const itemDate = new Date(item.timestamp);
      return itemDate >= startDate && itemDate <= endDate;
    });

    this.updateChartWithData(filteredData);
  }

  calculateStatistics(): any {
    if (this.timeData.length === 0) return null;

    const values = this.timeData.map(item => item.value);
    const sum = values.reduce((a, b) => a + b, 0);
    const avg = sum / values.length;
    const max = Math.max(...values);
    const min = Math.min(...values);

    return {
      average: avg,
      maximum: max,
      minimum: min,
      total: sum,
      count: values.length
    };
  }

  exportToCSV(): void {
    const csvContent = this.convertToCSV(this.timeData);
    this.downloadCSV(csvContent, 'time_data.csv');
  }

  private convertToCSV(data: any[]): string {
    const headers = Object.keys(data[0]);
    const csvRows = [
      headers.join(','),
      ...data.map(row => headers.map(header => row[header]).join(','))
    ];
    return csvRows.join('\\n');
  }

  private downloadCSV(content: string, filename: string): void {
    const blob = new Blob([content], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    window.URL.revokeObjectURL(url);
  }

  private updateChartWithData(data: any[]): void {
    const labels = data.map(item => item.timestamp);
    const values = data.map(item => item.value);

    this.chart.data.labels = labels;
    this.chart.data.datasets[0].data = values;
    this.chart.update();
  }
}`,
    github: 'https://github.com/luiscab19/time-visualizer.git'
  }
];

export { projects };
export default projects;