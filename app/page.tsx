"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play, Star, Users, Trophy, Gamepad2, Zap, Target, Crown } from "lucide-react"

export default function GamingWebsite() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  const featuredGames = [
    {
      id: 1,
      title: "Cyber Legends",
      genre: "RPG de Ação",
      rating: 4.9,
      players: "2.5M+",
      image: "/futuristic-cyberpunk-game-with-neon-lights.png",
      description: "Explore um futuro distópico nesta épica aventura cyberpunk",
    },
    {
      id: 2,
      title: "Mystic Realms",
      genre: "MMORPG Fantasia",
      rating: 4.8,
      players: "1.8M+",
      image: "/fantasy-medieval-game-with-magic-and-dragons.png",
      description: "Embarque em missões mágicas em um mundo de possibilidades infinitas",
    },
    {
      id: 3,
      title: "Speed Racers",
      genre: "Corrida",
      rating: 4.7,
      players: "3.2M+",
      image: "/high-speed-racing-cars-with-motion-blur.png",
      description: "Sinta a adrenalina na experiência de corrida definitiva",
    },
  ]

  const gameCategories = [
    { name: "Ação", icon: Zap, count: "150+" },
    { name: "Aventura", icon: Target, count: "200+" },
    { name: "Estratégia", icon: Crown, count: "80+" },
    { name: "Esportes", icon: Trophy, count: "120+" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Gamepad2 className="h-8 w-8 text-primary animate-float" />
              <span className="text-2xl font-bold text-foreground">GameHub</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#games" className="text-foreground hover:text-primary transition-colors">
                Jogos
              </a>
              <a href="#categories" className="text-foreground hover:text-primary transition-colors">
                Categorias
              </a>
              <a href="#community" className="text-foreground hover:text-primary transition-colors">
                Comunidade
              </a>
              <Button className="animate-glow">Jogar Agora</Button>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src="/dark-gaming-setup-with-purple-neon-lights--gaming-.png" alt="Gaming Setup" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/80 to-violet-900/80" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div
            className={`text-center transition-all duration-1000 ${isVisible ? "animate-slide-in-up" : "opacity-0"}`}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 text-balance drop-shadow-lg">
              A Experiência
              <span className="text-purple-400 block">Gaming Definitiva</span>
            </h1>
            <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto text-pretty drop-shadow">
              Descubra milhares de jogos incríveis, conecte-se com jogadores do mundo todo e mergulhe em aventuras
              infinitas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="text-lg px-8 py-6 animate-glow">
                <Play className="mr-2 h-5 w-5" />
                Começar a Jogar
              </Button>
              <Button size="lg" variant="outline" className="text-lg px-8 py-6 bg-transparent">
                <Users className="mr-2 h-5 w-5" />
                Entrar na Comunidade
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Games */}
      <section id="games" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Jogos em Destaque</h2>
            <p className="text-xl text-muted-foreground">Descubra os jogos mais populares agora</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredGames.map((game, index) => (
              <Card
                key={game.id}
                className={`group hover:scale-105 transition-all duration-300 hover:shadow-2xl border-border bg-card animate-slide-in-up`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={game.image || "/placeholder.svg"}
                    alt={game.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-secondary/90 text-secondary-foreground">
                      {game.genre}
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-card-foreground">{game.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">{game.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 fill-primary text-primary" />
                      <span className="text-sm font-medium text-card-foreground">{game.rating}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{game.players}</span>
                    </div>
                  </div>
                  <Button className="w-full group-hover:animate-glow">
                    <Play className="mr-2 h-4 w-4" />
                    Jogar Agora
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Game Categories */}
      <section id="categories" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Categorias de Jogos</h2>
            <p className="text-xl text-muted-foreground">Encontre seu gênero de jogo perfeito</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {gameCategories.map((category, index) => {
              const Icon = category.icon
              return (
                <Card
                  key={category.name}
                  className={`group hover:scale-105 transition-all duration-300 cursor-pointer hover:shadow-xl border-border bg-card animate-slide-in-up`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6 text-center">
                    <Icon className="h-12 w-12 text-primary mx-auto mb-4 group-hover:animate-float" />
                    <h3 className="text-xl font-semibold text-card-foreground mb-2">{category.name}</h3>
                    <p className="text-muted-foreground">{category.count} jogos</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div className="animate-slide-in-up">
              <div className="text-4xl font-bold text-primary mb-2">10M+</div>
              <div className="text-muted-foreground">Jogadores Ativos</div>
            </div>
            <div className="animate-slide-in-up" style={{ animationDelay: "0.1s" }}>
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Jogos Disponíveis</div>
            </div>
            <div className="animate-slide-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Países</div>
            </div>
            <div className="animate-slide-in-up" style={{ animationDelay: "0.3s" }}>
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Suporte</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-secondary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-primary-foreground mb-4 text-balance">
            Pronto para Começar sua Jornada Gaming?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto text-pretty">
            Junte-se a milhões de jogadores ao redor do mundo e descubra seu próximo jogo favorito hoje.
          </p>
          <Button size="lg" variant="secondary" className="text-lg px-8 py-6 animate-glow">
            <Gamepad2 className="mr-2 h-5 w-5" />
            Começar Agora
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-muted/50 border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Gamepad2 className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold text-foreground">GameHub</span>
            </div>
            <div className="text-muted-foreground text-center md:text-right">
              <p>&copy; 2024 GameHub. Todos os direitos reservados.</p>
              <p className="text-sm mt-1">A experiência gaming definitiva te aguarda.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
