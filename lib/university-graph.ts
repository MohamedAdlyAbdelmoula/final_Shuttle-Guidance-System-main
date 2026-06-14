/**
 * university-graph.ts
 * Coordinates from OpenStreetMap — Assiut University
 * Hardcoded IDs aligned directly to Firestore station document IDs.
 */

export interface Station {
  id: string
  name: string
  lat: number
  lng: number
}

export interface GraphNode {
  id: string
  x: number  // lng
  y: number  // lat
}

export interface GraphEdge {
  from: string
  to: string
  cost: number  // meters approx
}

export const STATIONS: Station[] = [
  // ══ GATES ══
  { id: 'f4ukuh8Dxxtv4l0KM7hH', name: 'بوابة الصيانة', lat: 27.184440, lng: 31.168520 },
  { id: 'jZtWXtuPx0zd5hR791HE', name: 'بوابة الجامعة الرئيسية', lat: 27.186347, lng: 31.174880 },
  { id: 'V4zxq08WnmvS8KlivfdG', name: 'بوابة الترعة', lat: 27.191397, lng: 31.173000 },
  { id: 'c5XobcRdrUYlnC1P6RQF', name: 'بوابة مستشفى الجامعة', lat: 27.186881, lng: 31.166300 },

  // ══ NORTH FACULTIES ══
  { id: 'JYYrtbsIlz9v8Vq3QzKc', name: 'كلية الزراعة', lat: 27.188350, lng: 31.168949 },
  { id: 'hhshQzvx6JBtyN2XOWrQ', name: 'كلية التربية الرياضية', lat: 27.188500, lng: 31.166495 },
  { id: 'ppo8pfwkoqe9I7W6dh8G', name: 'ملعب جامعة أسيوط', lat: 27.188874, lng: 31.174286 },

  // ══ WEST-CENTRE FACULTIES ══
  { id: 'f6hwuB5XCNMoiXFR0kNE', name: 'كلية العلوم', lat: 27.188950, lng: 31.171300 },
  { id: 'AzqlIx99BldHQwZN6hcN', name: 'كلية الصيدلة', lat: 27.188180, lng: 31.165757 },
  { id: 'thOOMFdu8483n9YOKy2A', name: 'كلية الطب', lat: 27.187162, lng: 31.167650 },

  // ══ CENTRE ══
  { id: '0sbuAScZzG7Dbiu6xBSU', name: 'كلية الحاسبات (FCI)', lat: 27.186198, lng: 31.168162 },
  { id: 'x0miqk0qUs1k64fqxnuf', name: 'كلية طب الأسنان', lat: 27.186960, lng: 31.169494 },

  // ══ NORTH-EAST FACULTIES ══
  { id: 'Z3GODIJdkw4OGwgevOJh', name: 'كلية التربية', lat: 27.189405, lng: 31.172900 },

  // ══ EAST FACULTIES ══
  { id: 'wV6eQZXbZyM7ze2J5xkX', name: 'كلية الحقوق والتجارة', lat: 27.187958, lng: 31.173506 },
  { id: 's94mttXqsdLjzAyIqnLE', name: 'كلية الهندسة', lat: 27.187630, lng: 31.172300 },

  // ══ STUDENT DORMS ══
  { id: 'sciqfxN1U34f7s0XE3Zg', name: 'المدينة الجامعية (أ)', lat: 27.187850, lng: 31.178294 },
  { id: 'wNPichJG4cHmJSM5jRr0', name: 'المدينة الجامعية (د)', lat: 27.188250, lng: 31.175300 },

  // ══ INTERMEDIATE HELPER NODES ══
  { id: 'guest_house', name: 'دار الضيافة', lat: 27.185200, lng: 31.170000 },
  { id: 'roundabout', name: 'الميدان الرئيسي', lat: 27.186500, lng: 31.171000 },
  { id: 'surgery', name: 'مبنى الجراحة', lat: 27.187200, lng: 31.173000 },
  { id: 'hospital', name: 'المستشفى الرئيسي', lat: 27.187000, lng: 31.165000 },
]

export const NODES: GraphNode[] = STATIONS.map(s => ({
  id: s.id,
  x: s.lng,
  y: s.lat,
}))

export const EDGES: GraphEdge[] = [
  // Gates → nearest stops
  { from: 'c5XobcRdrUYlnC1P6RQF', to: 'hospital', cost: 150 },
  { from: 'c5XobcRdrUYlnC1P6RQF', to: 'f6hwuB5XCNMoiXFR0kNE', cost: 200 },
  { from: 'c5XobcRdrUYlnC1P6RQF', to: 'AzqlIx99BldHQwZN6hcN', cost: 220 },

  { from: 'f4ukuh8Dxxtv4l0KM7hH', to: 'thOOMFdu8483n9YOKy2A', cost: 180 },
  { from: 'f4ukuh8Dxxtv4l0KM7hH', to: 'guest_house', cost: 200 },

  { from: 'jZtWXtuPx0zd5hR791HE', to: 'x0miqk0qUs1k64fqxnuf', cost: 150 },
  { from: 'jZtWXtuPx0zd5hR791HE', to: 'sciqfxN1U34f7s0XE3Zg', cost: 280 },

  { from: 'V4zxq08WnmvS8KlivfdG', to: 'JYYrtbsIlz9v8Vq3QzKc', cost: 180 },
  { from: 'V4zxq08WnmvS8KlivfdG', to: 'ppo8pfwkoqe9I7W6dh8G', cost: 220 },
  { from: 'V4zxq08WnmvS8KlivfdG', to: 'Z3GODIJdkw4OGwgevOJh', cost: 280 },

  // North axis
  { from: 'hhshQzvx6JBtyN2XOWrQ', to: 'JYYrtbsIlz9v8Vq3QzKc', cost: 250 },
  { from: 'hhshQzvx6JBtyN2XOWrQ', to: 'AzqlIx99BldHQwZN6hcN', cost: 180 },
  { from: 'JYYrtbsIlz9v8Vq3QzKc', to: 'ppo8pfwkoqe9I7W6dh8G', cost: 280 },
  { from: 'JYYrtbsIlz9v8Vq3QzKc', to: 'Z3GODIJdkw4OGwgevOJh', cost: 200 },
  { from: 'Z3GODIJdkw4OGwgevOJh', to: 'ppo8pfwkoqe9I7W6dh8G', cost: 350 },

  // West vertical axis
  { from: 'f6hwuB5XCNMoiXFR0kNE', to: 'AzqlIx99BldHQwZN6hcN', cost: 120 },
  { from: 'AzqlIx99BldHQwZN6hcN', to: 'thOOMFdu8483n9YOKy2A', cost: 180 },
  { from: 'thOOMFdu8483n9YOKy2A', to: 'guest_house', cost: 160 },
  { from: 'guest_house', to: 'wV6eQZXbZyM7ze2J5xkX', cost: 180 },
  { from: 'wV6eQZXbZyM7ze2J5xkX', to: 's94mttXqsdLjzAyIqnLE', cost: 160 },

  // Central roundabout hub
  { from: 'roundabout', to: 'f6hwuB5XCNMoiXFR0kNE', cost: 320 },
  { from: 'roundabout', to: 'Z3GODIJdkw4OGwgevOJh', cost: 250 },
  { from: 'roundabout', to: 'guest_house', cost: 160 },
  { from: 'roundabout', to: 'surgery', cost: 200 },
  { from: 'roundabout', to: '0sbuAScZzG7Dbiu6xBSU', cost: 150 },
  { from: 'surgery', to: 'ppo8pfwkoqe9I7W6dh8G', cost: 350 },

  // East axis
  { from: '0sbuAScZzG7Dbiu6xBSU', to: 'x0miqk0qUs1k64fqxnuf', cost: 180 },
  { from: '0sbuAScZzG7Dbiu6xBSU', to: 'wV6eQZXbZyM7ze2J5xkX', cost: 200 },
  { from: 'x0miqk0qUs1k64fqxnuf', to: 'surgery', cost: 200 },
  { from: 'x0miqk0qUs1k64fqxnuf', to: 'sciqfxN1U34f7s0XE3Zg', cost: 220 },

  // Dorms
  { from: 'sciqfxN1U34f7s0XE3Zg', to: 'wNPichJG4cHmJSM5jRr0', cost: 200 },
  { from: 'sciqfxN1U34f7s0XE3Zg', to: 's94mttXqsdLjzAyIqnLE', cost: 380 },
  { from: 'wNPichJG4cHmJSM5jRr0', to: 's94mttXqsdLjzAyIqnLE', cost: 450 },
]

export function getNearestNode(lat: number, lng: number): GraphNode {
  let nearestNode = NODES[0]
  let minDistance = Infinity

  NODES.forEach((node) => {
    const dx = node.x - lng
    const dy = node.y - lat
    const dist = dx * dx + dy * dy
    if (dist < minDistance) {
      minDistance = dist
      nearestNode = node
    }
  })

  return nearestNode
}

// Haversine distance in meters
export function getHaversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371e3 // Earth radius in meters
  const φ1 = (lat1 * Math.PI) / 180
  const φ2 = (lat2 * Math.PI) / 180
  const Δφ = ((lat2 - lat1) * Math.PI) / 180
  const Δλ = ((lon2 - lon1) * Math.PI) / 180

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

  return R * c
}

export function aStar(startId: string, goalId: string): { path: string[]; cost: number } {
  if (startId === goalId) return { path: [startId], cost: 0 }

  const goalNode = NODES.find(n => n.id === goalId)
  if (!goalNode) return { path: [], cost: Infinity }

  const openSet = new Set<string>([startId])
  const cameFrom: Record<string, string> = {}
  
  const gScore: Record<string, number> = {}
  NODES.forEach(n => (gScore[n.id] = Infinity))
  gScore[startId] = 0

  const fScore: Record<string, number> = {}
  NODES.forEach(n => (fScore[n.id] = Infinity))
  
  const startNode = NODES.find(n => n.id === startId)
  if (!startNode) return { path: [], cost: Infinity }
  fScore[startId] = getHaversineDistance(startNode.y, startNode.x, goalNode.y, goalNode.x)

  const adj: Record<string, { to: string; cost: number }[]> = {}
  NODES.forEach((n) => { adj[n.id] = [] })

  EDGES.forEach((e) => {
    if (adj[e.from] && adj[e.to]) {
      adj[e.from].push({ to: e.to, cost: e.cost })
      adj[e.to].push({ to: e.from, cost: e.cost })
    }
  })

  while (openSet.size > 0) {
    let currentId = ''
    let minFScore = Infinity

    openSet.forEach(nodeId => {
      if (fScore[nodeId] < minFScore) {
        minFScore = fScore[nodeId]
        currentId = nodeId
      }
    })

    if (currentId === goalId) {
      const path: string[] = []
      let curr = currentId
      while (cameFrom[curr]) {
        path.unshift(curr)
        curr = cameFrom[curr]
      }
      path.unshift(startId)
      return { path, cost: gScore[goalId] }
    }

    openSet.delete(currentId)

    const neighbors = adj[currentId] || []
    for (const neighbor of neighbors) {
      const tentativeGScore = gScore[currentId] + neighbor.cost

      if (tentativeGScore < gScore[neighbor.to]) {
        cameFrom[neighbor.to] = currentId
        gScore[neighbor.to] = tentativeGScore
        
        const neighborNode = NODES.find(n => n.id === neighbor.to)
        if (neighborNode) {
          fScore[neighbor.to] = tentativeGScore + getHaversineDistance(neighborNode.y, neighborNode.x, goalNode.y, goalNode.x)
          openSet.add(neighbor.to)
        }
      }
    }
  }

  return { path: [], cost: Infinity }
}

export function getOptimalRoute(
  shuttleLat: number,
  shuttleLng: number,
  targetStationIds: string[]
): string[] {
  if (targetStationIds.length === 0) return []

  const startNode = getNearestNode(shuttleLat, shuttleLng)
  let currentId = startNode.id

  const remaining = new Set(targetStationIds)
  const fullPath: string[] = [currentId]

  while (remaining.size > 0) {
    let nearestId = ''
    let shortestPathToNearest: string[] = []
    let minCost = Infinity

    for (const targetId of remaining) {
      const { path, cost } = aStar(currentId, targetId)
      if (cost < minCost) {
        minCost = cost
        nearestId = targetId
        shortestPathToNearest = path
      }
    }

    if (nearestId === '') {
      break
    }

    for (let i = 1; i < shortestPathToNearest.length; i++) {
      fullPath.push(shortestPathToNearest[i])
    }

    remaining.delete(nearestId)
    currentId = nearestId
  }

  return fullPath
}

import { ROAD_GEOMETRY } from './edge-geometry'

export function getEdgeGeometry(fromId: string, toId: string): [number, number][] {
  const key1 = `${fromId}-${toId}`
  if (ROAD_GEOMETRY[key1]) return ROAD_GEOMETRY[key1]
  
  const key2 = `${toId}-${fromId}`
  if (ROAD_GEOMETRY[key2]) {
    // Reverse the geometry coordinates since it's the opposite direction
    const reversed = [...ROAD_GEOMETRY[key2]].reverse()
    return reversed
  }

  // Fallback to straight line if missing
  const fromNode = STATIONS.find(s => s.id === fromId)
  const toNode = STATIONS.find(s => s.id === toId)
  if (fromNode && toNode) {
    return [[fromNode.lat, fromNode.lng], [toNode.lat, toNode.lng]]
  }
  return []
}

export function buildDetailedPath(nodeIds: string[]): { lat: number, lng: number }[] {
  if (nodeIds.length === 0) return []
  if (nodeIds.length === 1) {
    const node = STATIONS.find(s => s.id === nodeIds[0])
    return node ? [{ lat: node.lat, lng: node.lng }] : []
  }

  const detailedPath: { lat: number, lng: number }[] = []
  
  for (let i = 0; i < nodeIds.length - 1; i++) {
    const fromId = nodeIds[i]
    const toId = nodeIds[i + 1]
    const geom = getEdgeGeometry(fromId, toId)
    
    // To prevent duplicate coordinates at intersections, we skip the last point 
    // of each segment except for the very last segment in the entire route.
    const isLastSegment = i === nodeIds.length - 2
    for (let j = 0; j < geom.length; j++) {
      if (!isLastSegment && j === geom.length - 1) {
        continue // skip end point to avoid duplicate with next segment start
      }
      detailedPath.push({ lat: geom[j][0], lng: geom[j][1] })
    }
  }

  return detailedPath
}
