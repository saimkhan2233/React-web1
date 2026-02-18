const Features = () => {
  const features = [
    {
      id: 1,
      title: 'Fast Performance',
      description: 'Lightning fast loading times and smooth user experience.',
      icon: '⚡'
    },
    {
      id: 2,
      title: 'Easy to Use',
      description: 'Intuitive interface that anyone can master in minutes.',
      icon: '🎯'
    },
    {
      id: 3,
      title: '24/7 Support',
      description: 'Round-the-clock customer support to help you anytime.',
      icon: '💬'
    }
  ];

  return (
    <section id="features">
      <center>
        <h2>Our Features</h2>
      </center>
      <table width="100%" cellPadding="20">
        <tbody>
          <tr>
            {features.map(feature => (
              <td key={feature.id} valign="top">
                <FeatureCard 
                  title={feature.title}
                  description={feature.description}
                  icon={feature.icon}
                />
              </td>
            ))}
          </tr>
        </tbody>
      </table>
      <hr />
    </section>
  );
};